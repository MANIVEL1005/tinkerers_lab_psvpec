
import { NextResponse } from 'next/server';
import admin from 'firebase-admin';

// --- CONFIGURATION ---
// The list of emails to grant admin privileges to.
const ADMIN_EMAILS = [
  'abinamani123@gmail.com',
  'tl@psvpec.in'
];

/**
 * Initializes the Firebase Admin SDK.
 * This is a critical server-side operation.
 */
function initializeFirebaseAdmin() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  // IMPORTANT: This replaces the escaped newline characters with actual newlines
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!projectId || !clientEmail || !privateKey) {
    const missingVars = [];
    if (!projectId) missingVars.push('NEXT_PUBLIC_FIREBASE_PROJECT_ID');
    if (!clientEmail) missingVars.push('FIREBASE_CLIENT_EMAIL');
    if (!privateKey) missingVars.push('FIREBASE_PRIVATE_KEY');
    
    const errorMessage = `Firebase Admin SDK Init Error: Missing required environment variables: ${missingVars.join(', ')}.`;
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
    console.error('Firebase Admin SDK Initialization Error:', error.message);
    throw new Error('Failed to initialize Firebase Admin SDK. Check server logs for details.');
  }
}

/**
 * API route handler for GET requests to seed admin users.
 * This is a one-time setup script.
 * IMPORTANT: The users for the emails below must already exist in Firebase Authentication.
 * This script only grants them privileges; it does not create them.
 */
export async function GET(request: Request) {
  try {
    initializeFirebaseAdmin();
    const auth = admin.auth();
    const results = [];

    for (const email of ADMIN_EMAILS) {
      try {
        const user = await auth.getUserByEmail(email);
        await auth.setCustomUserClaims(user.uid, { admin: true });
        results.push({ email, status: 'SUCCESS', message: `Admin claim set for ${user.uid}` });
      } catch (error: any) {
        if (error.code === 'auth/user-not-found') {
          results.push({ email, status: 'ERROR', message: 'User not found in Firebase Authentication. Please create the user first (e.g., by signing them up via the app or console) before running this script.' });
        } else {
          results.push({ email, status: 'ERROR', message: `Failed to set claim: ${error.message}` });
        }
      }
    }
    
    return NextResponse.json({
      message: 'Admin seeding process completed. Please check the results.',
      results,
    });

  } catch (error: any) {
    console.error('Admin Seeding Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
