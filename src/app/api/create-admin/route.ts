
import { NextResponse } from 'next/server';
import admin from 'firebase-admin';
import { z } from 'zod';

// Load environment variables for server-side
import 'dotenv/config';

const adminRegisterSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  secretKey: z.string().min(1, 'Secret key is required'),
});

function initializeFirebaseAdmin() {
  // Check if the app is already initialized to prevent re-initialization
  if (admin.apps.length > 0) {
    return admin.app();
  }

  // The service account key is expected to be in a single environment variable,
  // especially in serverless environments like Vercel or Firebase App Hosting.
  const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

  if (!serviceAccountString) {
    console.error('Firebase Admin SDK Error: FIREBASE_SERVICE_ACCOUNT_KEY environment variable is not set.');
    throw new Error('Server configuration error: Firebase credentials are not set.');
  }

  try {
    const serviceAccount = JSON.parse(serviceAccountString);

    // Initialize the app with credentials and the database URL, which is often required.
    return admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: `https://${serviceAccount.project_id}.firebaseio.com`,
    });
  } catch (error: any) {
    console.error('Firebase Admin SDK Initialization Error: Failed to parse service account key or initialize app.', error.message);
    throw new Error('Failed to initialize Firebase Admin SDK. Check server logs for details.');
  }
}


export async function POST(request: Request) {
  try {
    initializeFirebaseAdmin();
    
    const body = await request.json();
    const parsedData = adminRegisterSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json({ error: 'Invalid input data', details: parsedData.error.errors }, { status: 400 });
    }
    
    const { name, email, password, secretKey } = parsedData.data;

    const adminSecretKey = process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY || 'PSVPEC@2025';

    if (secretKey !== adminSecretKey) {
      return NextResponse.json({ error: 'The provided secret key is incorrect.' }, { status: 403 });
    }

    // 1. Create user in Firebase Auth
    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name,
      emailVerified: true, // Admins are verified by default
    });

    // 2. Set custom claim to identify user as an admin
    await admin.auth().setCustomUserClaims(userRecord.uid, { admin: true });

    // 3. Create user profile in Firestore
    const db = admin.firestore();
    await db.collection('users').doc(userRecord.uid).set({
      name,
      email,
      isVerified: true,
      role: 'admin',
    });

    return NextResponse.json({ uid: userRecord.uid, message: 'Admin user created successfully' });

  } catch (error: any)
{
    console.error('Admin Creation Error:', error);
    
    let errorMessage = 'An unexpected error occurred.';
    if (error.code === 'auth/email-already-exists') {
        errorMessage = 'An admin with this email already exists.';
    } else if (error.message.includes('Firebase credentials')) {
        errorMessage = 'Server configuration error: Could not initialize admin services.';
    } else if (error.message) {
        errorMessage = error.message;
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
