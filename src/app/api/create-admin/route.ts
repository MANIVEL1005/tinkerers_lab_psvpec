
import { NextRequest, NextResponse } from 'next/server';
import * as admin from 'firebase-admin';
import serviceAccount from '../../../../serviceAccountKey.json';

// Initialize the Firebase Admin SDK
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const firestore = admin.firestore();

export async function POST(req: NextRequest) {
  try {
    const { email, password, name } = await req.json();

    // 1. Create user in Firebase Authentication
    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name,
      emailVerified: true, // Admins are verified by default
    });

    // 2. Set custom claim to identify user as an admin
    await admin.auth().setCustomUserClaims(userRecord.uid, { admin: true });

    // 3. Create user profile in Firestore
    const userDocRef = firestore.collection('users').doc(userRecord.uid);
    await userDocRef.set({
      name: name,
      email: email,
      role: 'admin',
      isVerified: true, // Redundant but good for consistency
      // You can add other default admin fields here if needed
      year: 0,
      college: 'N/A',
      department: 'Administration',
    });

    return NextResponse.json({ uid: userRecord.uid }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating admin user:', error);
    // Distinguish between client errors and server errors
    if (error.code === 'auth/email-already-exists') {
        return NextResponse.json({ error: 'This email is already registered as an admin.' }, { status: 409 });
    }
    return NextResponse.json({ error: error.message || 'Failed to create admin user.' }, { status: 500 });
  }
}
