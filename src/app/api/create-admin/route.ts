
import { NextResponse } from 'next/server';
import admin from 'firebase-admin';
import { z } from 'zod';

const adminRegisterSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  secretKey: z.string().min(1, 'Secret key is required'),
});

// This is the robust, correct way to initialize the Admin SDK in a serverless environment
function initializeFirebaseAdmin() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  // Check for the existence of all required environment variables
  const requiredEnvVars = [
    'FIREBASE_CLIENT_EMAIL',
    'FIREBASE_PRIVATE_KEY',
    'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  ];
  const missingVars = requiredEnvVars.filter(v => !process.env[v]);

  if (missingVars.length > 0) {
    console.error(`Firebase Admin SDK Initialization Error: Missing environment variables: ${missingVars.join(', ')}`);
    throw new Error('Server configuration error: Firebase credentials are not fully set.');
  }

  // The private key needs to have its newlines restored.
  const privateKey = (process.env.FIREBASE_PRIVATE_KEY as string).replace(/\\n/g, '\n');

  try {
    return admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: privateKey,
      }),
      databaseURL: `https://${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}.firebaseio.com`,
    });
  } catch (error: any) {
    console.error('Firebase Admin SDK Initialization Error: Failed to initialize app.', error.message);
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

    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name,
      emailVerified: true,
    });

    await admin.auth().setCustomUserClaims(userRecord.uid, { admin: true });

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

