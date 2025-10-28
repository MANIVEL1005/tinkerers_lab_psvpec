import { NextResponse } from 'next/server';
import admin from 'firebase-admin';
import { z } from 'zod';

const adminRegisterSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  secretKey: z.string().min(1, 'Secret key is required'),
});

function initializeFirebaseAdmin() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  // This is the crucial part: In serverless environments, the private key from an env var
  // often has its newlines escaped. We must replace them back to actual newlines.
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!projectId || !clientEmail || !privateKey) {
    let missingVars = [];
    if (!projectId) missingVars.push('NEXT_PUBLIC_FIREBASE_PROJECT_ID');
    if (!clientEmail) missingVars.push('FIREBASE_CLIENT_EMAIL');
    if (!privateKey) missingVars.push('FIREBASE_PRIVATE_KEY');
    
    const errorMessage = `Firebase Admin SDK Initialization Error: The following required environment variables are not set: ${missingVars.join(', ')}. Please check your server configuration.`;
    console.error(errorMessage);
    throw new Error(errorMessage);
  }

  try {
    return admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
      databaseURL: `https://${projectId}.firebaseio.com`,
    });
  } catch (error: any) {
    console.error('Firebase Admin SDK Initialization Error: Failed to initialize app.', error.message);
    throw new Error('Failed to initialize Firebase Admin SDK. Check server logs for details. This is often due to an invalid private key format.');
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

  } catch (error: any) {
    console.error('Admin Creation Error:', error);
    
    let errorMessage = 'An unexpected error occurred during admin creation.';
    if (error.code === 'auth/email-already-exists') {
        errorMessage = 'An admin with this email already exists.';
    } else if (error.message.includes('Firebase Admin SDK Initialization Error')) {
        errorMessage = error.message; // Use the more specific error from initialization
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
