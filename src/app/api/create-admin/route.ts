
import { NextResponse } from 'next/server';
import admin from 'firebase-admin';
import { z } from 'zod';
import 'dotenv/config';

// Schema for validating the incoming registration request
const adminRegisterSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  secretKey: z.string().min(1, 'Secret key is required'),
});

// --- List of authorized emails that can create an admin account ---
const ALLOWED_ADMIN_EMAILS = [
  'abinamani123@gmail.com',
  'tl@psvpec.in',
];

/**
 * Initializes the Firebase Admin SDK, ensuring it's only done once.
 * It uses a Base64 encoded service account key for reliability in serverless environments.
 */
function initializeFirebaseAdmin() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const encodedServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

  if (!encodedServiceAccount) {
    const errorMessage = 'Firebase Admin SDK Initialization Error: The FIREBASE_SERVICE_ACCOUNT_BASE64 environment variable is not set. Please encode your service account JSON to Base64 and set it.';
    console.error(errorMessage);
    throw new Error(errorMessage);
  }

  if (!projectId) {
      const errorMessage = 'Firebase Admin SDK Initialization Error: The NEXT_PUBLIC_FIREBASE_PROJECT_ID environment variable is not set.';
      console.error(errorMessage);
      throw new Error(errorMessage);
  }

  try {
    const serviceAccountJson = Buffer.from(encodedServiceAccount, 'base64').toString('utf8');
    const serviceAccount = JSON.parse(serviceAccountJson);

    return admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: `https://${projectId}.firebaseio.com`,
    });
  } catch (error: any) {
    console.error('Firebase Admin SDK Initialization Error: Failed to parse or use the Base64-encoded service account key.', error.message);
    throw new Error('Failed to initialize Firebase Admin SDK. Check if FIREBASE_SERVICE_ACCOUNT_BASE64 is a valid, non-empty Base64 string.');
  }
}

/**
 * API route handler for POST requests to register a new admin user.
 */
export async function POST(request: Request) {
  try {
    // 1. Initialize Firebase Admin SDK.
    initializeFirebaseAdmin();
    
    // 2. Parse and validate the incoming request body.
    const body = await request.json();
    const parsedData = adminRegisterSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json({ error: 'Invalid input data', details: parsedData.error.errors }, { status: 400 });
    }
    
    const { name, email, password, secretKey } = parsedData.data;

    // 3. Security Check: Only allow specific emails to register as admins.
    if (!ALLOWED_ADMIN_EMAILS.includes(email.toLowerCase())) {
      return NextResponse.json({ error: 'This email address is not authorized for admin registration.' }, { status: 403 });
    }

    // 4. Verify the admin secret key.
    const adminSecretKey = process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY || 'PSVPEC@2025';
    if (secretKey !== adminSecretKey) {
      return NextResponse.json({ error: 'The provided secret key is incorrect.' }, { status: 403 });
    }

    // 5. Create the user in Firebase Authentication.
    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name,
      emailVerified: true, // Admins are auto-verified.
    });

    // 6. Set a custom claim to mark this user as an admin.
    await admin.auth().setCustomUserClaims(userRecord.uid, { admin: true });

    // 7. Create the admin's user profile in Firestore.
    const db = admin.firestore();
    await db.collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      name,
      email,
      isVerified: true,
      role: 'admin',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    // 8. Return a success response.
    return NextResponse.json({ uid: userRecord.uid, message: 'Admin user created successfully' });

  } catch (error: any) {
    // 9. Handle any errors that occur during the process.
    console.error('Admin Creation Error:', error);
    
    let errorMessage = 'An unexpected error occurred during admin registration.';
    
    if (error.code === 'auth/email-already-exists') {
        errorMessage = 'An account with this email already exists.';
    } else if (error.message.includes('Firebase Admin SDK Initialization Error')) {
        // Pass the specific, clear initialization error to the frontend.
        errorMessage = error.message; 
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
