import { initializeApp, getApps, cert, ServiceAccount } from "firebase-admin/app";
import { getAuth, Auth } from "firebase-admin/auth";
import { getFirestore, Firestore } from "firebase-admin/firestore";
import fs from "fs";
import path from "path";

// Locate our Firebase service account key
const serviceAccountPath = path.join(
    process.cwd(),
    "secrets",
    "firebase-service-account.json"
);

// Read our Firebase credentials
const serviceAccount = JSON.parse(
    fs.readFileSync(serviceAccountPath, "utf8")
) as ServiceAccount;

// Initialize Firebase
if (getApps().length === 0) {
    initializeApp({
        credential: cert(serviceAccount)
    });
}

// Firebase Authentication
const auth: Auth = getAuth();

// Firebase Firestore Database
const db: Firestore = getFirestore();

export { auth, db };