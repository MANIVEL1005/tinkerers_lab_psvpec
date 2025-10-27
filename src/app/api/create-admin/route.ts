
import { NextResponse } from 'next/server';
import admin from 'firebase-admin';
import { z } from 'zod';

// Correctly type the service account
interface ServiceAccount {
  projectId?: string;
  privateKey?: string;
  clientEmail?: string;
}

const serviceAccount: ServiceAccount = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
};

// Initialize Firebase Admin SDK if not already initialized
if (!admin.apps.length) {
  try {
    if (serviceAccount.projectId && serviceAccount.privateKey && serviceAccount.clientEmail) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      console.log('Firebase Admin SDK initialized successfully.');
    } else {
      console.error('Firebase Admin Initialization Error: Missing service account credentials in environment variables.');
    }
  } catch (error: any) {
    console.error('Firebase Admin Initialization Error:', error.message);
  }
}

const adminRegisterSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(request: Request) {
  // Check if admin app is initialized
  if (!admin.apps.length || !admin.apps[0]) {
    console.error("API Error: Firebase Admin SDK is not initialized.");
    return NextResponse.json({ error: 'Firebase Admin SDK not initialized. Please check server logs for details.' }, { status: 500 });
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
