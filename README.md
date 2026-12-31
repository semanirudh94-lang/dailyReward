# OG Rewards - Phase 1 prototype

Mobile-first React/Vite prototype for fictional activities, quizzes, non-cash reward points and OG badges. All state lives in the browser and no real payments, deposits, crypto transactions, or cash redemption are available.

## Run locally
Install Node.js 22+ and run `npm install`, then `npm run dev`. Run `npm test` and `npm run build` for checks.

## Architecture
React UI -> local demo state. Firebase Hosting configuration is included, and Firestore is denied by default. A later authorized backend can be implemented separately with a secure identity model and server-side verification. No Firebase project is connected or deployed. No secret keys should be committed.

## Important files
Read ADMIN_GUIDE.md and MAINTENANCE_GUIDE.md.

## Optional Firebase account integration
Register a Web app in the Firebase Console for the project, enable Email/Password sign-in and create Firestore in production mode. The default public Web App configuration is already included in src/firebase.js. No .env.local file is required. For a different Firebase project, copy .env.example to .env.local, set VITE_FIREBASE_USE_CUSTOM_CONFIG=true and fill in all Web SDK configuration values, then restart Vite. Keep the browser API key restricted to Firebase-related APIs and do not commit server credentials. Apply the included Firestore rules to the intended project only after reviewing them. If a custom configuration is incomplete, the local demo still works. Firebase stores only authenticated users' limited profiles and never accepts point, role or financial writes from the browser.

The Account panel supports email/password sign-in, signup, password reset and profile display names. The admin preview remains a local mock. Live campaigns, server-side points, payouts and crypto services are not implemented.
