
import { NextResponse } from 'next/server';
import admin from 'firebase-admin';
import { z } from 'zod';

// Correctly type the service account
interface ServiceAccount {
  projectId?: string;
  privateKey?: string;
  clientEmail?: string;
}

// Check if the required environment variables are set.
// The private key needs to have its newlines properly escaped in the environment variable.
const serviceAccount: ServiceAccount = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
};

const adminRegisterSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string().min(6),
});

// Initialize Firebase Admin SDK
// This is the correct way to initialize in a serverless environment.
if (!admin.apps.length) {
  try {
    // Ensure all parts of the service account are present before initializing
    if (serviceAccount.projectId && serviceAccount.privateKey && serviceAccount.clientEmail) {
        admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
        });
    } else {
        console.error('Firebase Admin Initialization Error: Missing service account credentials in environment variables.');
    }
  } catch (error: any) {
    console.error('Firebase Admin Initialization Error:', error.message);
  }
}


export async function POST(request: Request) {
  // Check if admin app is initialized
  if (!admin.apps.length) {
    return NextResponse.json({ error: 'Firebase Admin SDK not initialized.' }, { status: 500 });
  }

  try {
    const body = await request.json();
    const { name, email, password } = adminRegisterSchema.parse(body);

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
      department: 'Administration',
      year: 0,
      college: 'PSVPEC',
      registrationNumber: 'N/A',
      phoneNumber: 'N/A',
    });

    return NextResponse.json({ uid: userRecord.uid, message: 'Admin user created successfully' });

  } catch (error) {
    console.error('Admin Creation Error:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input data', details: error.errors }, { status: 400 });
    }
    
    let errorMessage = 'An unexpected error occurred.';
    if (error instanceof Error) {
        // Check for specific Firebase Admin SDK errors
        if ('code' in error && error.code === 'auth/email-already-exists') {
            errorMessage = 'An admin with this email already exists.';
        } else {
            errorMessage = error.message;
        }
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
