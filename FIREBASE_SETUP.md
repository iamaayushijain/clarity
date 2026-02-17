# Firebase Setup Guide

## Overview
This guide explains how to set up Firebase Authentication and Firestore Database for Credible Compass.

## Prerequisites
- Firebase project created at [Firebase Console](https://console.firebase.google.com/)
- Project ID: `clarity-7f126`

## Step 1: Enable Firebase Services

### Enable Authentication
1. Go to Firebase Console → Authentication
2. Click "Get Started"
3. Enable the following sign-in methods:
   - **Email/Password**: Enable this provider
   - **Google**: Enable and configure OAuth consent screen

### Enable Firestore Database
1. Go to Firebase Console → Firestore Database
2. Click "Create Database"
3. Choose production mode
4. Select your database location (e.g., `us-central`)

## Step 2: Configure Firestore Security Rules

Go to Firestore Database → Rules and replace with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Query History Collection
    match /queryHistory/{document} {
      // Allow users to read and write their own query history
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      // Allow users to create new query history entries
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## Step 3: Set Up Environment Variables

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your Firebase configuration:
```env
# OpenAI API Configuration
VITE_OPENAI_API_KEY=your_openai_api_key_here

# Firebase Configuration
VITE_FIREBASE_API_KEY=AIzaSyDXHyxRD_ZS0xao04KrYdTfg6_HxoYxRik
VITE_FIREBASE_AUTH_DOMAIN=clarity-7f126.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=clarity-7f126
VITE_FIREBASE_STORAGE_BUCKET=clarity-7f126.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=671908200772
VITE_FIREBASE_APP_ID=1:671908200772:web:a81ea51980f57083d75711
VITE_FIREBASE_MEASUREMENT_ID=G-CGG56RNYK4
```

**Important**: Never commit your `.env` file to version control!

## Step 4: Firestore Data Structure

### Collection: `queryHistory`

Each document contains:
```typescript
{
  id: string (auto-generated)
  userId: string (Firebase Auth UID)
  query: string (user's research question)
  response: ResearchResponse (OpenAI analysis result)
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

### Indexes Required

Firestore will automatically create the necessary indexes. If you see an error about missing indexes, click the link in the error message to create them automatically.

## Step 5: Test the Integration

1. Start your development server:
```bash
npm run dev
```

2. Visit the app and create a new account
3. Perform a research query
4. Check Firestore Console to verify the data was saved

## Features Implemented

### Authentication
- ✅ Email/Password signup and login
- ✅ Google OAuth login
- ✅ Password reset via email
- ✅ Protected routes (Research page requires authentication)
- ✅ User session persistence
- ✅ Logout functionality

### Database
- ✅ Save query history to Firestore
- ✅ Load user's previous queries
- ✅ Query history dropdown in Research page
- ✅ Click to reload previous research
- ✅ Automatic timestamping

## Security Notes

1. **API Keys**: All Firebase configuration is stored in environment variables
2. **Security Rules**: Users can only access their own data
3. **Authentication Required**: Research page is protected and requires login
4. **No Server Needed**: All operations run client-side with Firebase SDKs

## Troubleshooting

### Issue: "Missing or insufficient permissions"
- Check Firestore security rules are correctly configured
- Ensure user is authenticated before accessing database

### Issue: "Firebase: Error (auth/operation-not-allowed)"
- Enable the authentication method in Firebase Console

### Issue: "API key not valid"
- Verify all environment variables are correctly set in `.env`
- Restart the development server after changing `.env`

### Issue: "Missing index" error
- Click the link in the error message to create the index automatically
- Wait a few minutes for the index to build

## File Structure

```
src/
├── lib/
│   └── firebase.ts              # Firebase initialization
├── contexts/
│   └── AuthContext.tsx          # Authentication context provider
├── services/
│   ├── openai.ts                # OpenAI API service
│   └── database.ts              # Firestore database operations
├── components/
│   └── auth/
│       ├── LoginForm.tsx        # Login form component
│       ├── SignupForm.tsx       # Signup form component
│       └── ProtectedRoute.tsx   # Route protection wrapper
└── pages/
    ├── Login.tsx                # Login page
    ├── Signup.tsx               # Signup page
    └── Research.tsx             # Research page (protected)
```

## Next Steps

1. Consider adding user profile management
2. Implement query sharing functionality
3. Add email verification
4. Set up Firebase Analytics for usage tracking
5. Implement rate limiting for API calls
6. Add data export functionality

## Support

For Firebase-specific issues, refer to:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firebase Authentication Documentation](https://firebase.google.com/docs/auth)
