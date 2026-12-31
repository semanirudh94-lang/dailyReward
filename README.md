# OG Rewards - Phase 1 prototype

Mobile-first React/Vite prototype for fictional activities, quizzes, non-cash reward points and OG badges. All state lives in the browser and no real payments, deposits, crypto transactions, or cash redemption are available.

## Run locally
Install Node.js 22+ and run `npm install`, then `npm run dev`. Run `npm test` and `npm run build` for checks.

## Architecture
React UI -> local demo state. Firebase Hosting configuration is included, and Firestore is denied by default. A later authorized backend can be implemented separately with a secure identity model and server-side verification. No Firebase project is connected or deployed. No secret keys should be committed.

## Important files
Read ADMIN_GUIDE.md and MAINTENANCE_GUIDE.md.
