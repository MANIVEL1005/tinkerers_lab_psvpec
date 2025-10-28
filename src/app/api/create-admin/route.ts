
import { NextResponse } from 'next/server';
import admin from 'firebase-admin';
import { z } from 'zod';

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
 * It pulls credentials directly from environment variables.
 */
function initializeFirebaseAdmin() {
  // If the app is already initialized, return the existing instance to avoid errors.
  if (admin.apps.length > 0) {
    return admin.app();
  }

  // Pull credentials from environment variables.
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  // This is the critical step: Correctly format the private key by replacing
  // escaped newlines with actual newline characters.
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  // Check if all required environment variables are present and provide a clear error if not.
  if (!projectId || !clientEmail || !privateKey) {
    const missingVars = [];
    if (!projectId) missingVars.push('NEXT_PUBLIC_FIREBASE_PROJECT_ID');
    if (!clientEmail) missingVars.push('FIREBASE_CLIENT_EMAIL');
    if (!privateKey) missingVars.push('FIREBASE_PRIVATE_KEY');
    
    const errorMessage = `Firebase Admin SDK Initialization Error: The following required environment variables are not set: ${missingVars.join(', ')}. Please check your server configuration.`;
    console.error(errorMessage);
    throw new Error(errorMessage);
  }

  // Try to initialize the app with the credentials.
  try {
    return admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
      // The databaseURL is required for the Admin SDK to function correctly.
      databaseURL: `https://${projectId}.firebaseio.com`,
    });
  } catch (error: any) {
    console.error('Firebase Admin SDK Initialization Error: Failed to initialize app.', error.message);
    throw new Error('Failed to initialize Firebase Admin SDK. This is often due to an invalid private key format. Check server logs for details.');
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
