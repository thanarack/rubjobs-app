# Google Authentication Setup for React Native with Firebase Expo

This guide explains how to set up Google authentication for your React Native Expo app using Firebase and expo-auth-session.

## Prerequisites

1. Firebase project configured
2. Google Cloud Console project with OAuth 2.0 credentials
3. Expo development environment

## Environment Variables

Add these to your `.env` file:

```env
# Firebase Config (you already have these)
EXPO_PUBLIC_FB_API_KEY=your_firebase_api_key
EXPO_PUBLIC_FB_AUTH_DOMAIN=your_firebase_auth_domain
EXPO_PUBLIC_FB_PROJECT_ID=your_firebase_project_id
EXPO_PUBLIC_FB_STORAGE_BUCKET=your_firebase_storage_bucket
EXPO_PUBLIC_FB_SENDER_ID=your_firebase_sender_id
EXPO_PUBLIC_FB_APP_ID=your_firebase_app_id

# Google OAuth (NEW - you need to add these)
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=your_google_ios_client_id
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=your_google_android_client_id
```

**Important**: We only need mobile client IDs for the app. The web client ID is only needed in Firebase Console.

## Google Cloud Console Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Go to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth 2.0 Client IDs"
5. Create TWO mobile client IDs:

   **Android Client ID:**
   - Application type: Android
   - Package name: `com.thanastudio.rubjobs`
   - SHA-1 certificate fingerprint: Your app's SHA-1 fingerprint
   - Use this for `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID`

   **iOS Client ID:**
   - Application type: iOS
   - Bundle ID: `com.thanastudio.rubjobs`
   - Use this for `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID`

## App Configuration

Your `app.json` is already correctly configured:
```json
{
  "expo": {
    "scheme": "rubjobs",
    "ios": {
      "bundleIdentifier": "com.thanastudio.rubjobs"
    },
    "android": {
      "package": "com.thanastudio.rubjobs"
    }
  }
}
```

## Getting SHA-1 Fingerprint for Android

For Android, you'll need to get your SHA-1 fingerprint:

```bash
# For development (debug keystore)
keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android

# For production (if you have a release keystore)
keytool -list -v -keystore your-release-key.keystore -alias your-key-alias
```

**Important**: The SHA-1 fingerprint must match exactly what's in your keystore file.

## Firebase Console Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to "Authentication" > "Sign-in method"
4. Enable "Google" as a sign-in provider
5. **Important**: For the Client ID field, you can use either:
   - Your iOS Client ID, OR
   - Your Android Client ID, OR
   - Create a separate Web Client ID (optional, for web support)
6. Add your app's domain to authorized domains

## Common OAuth Errors & Solutions

### "custom scheme URIs are not allowed for web client type"
This error occurs when you try to use a web client ID for mobile authentication. **Solution**: Use only mobile client IDs in your app.

### "invalid_request" Error
This usually means:
1. **Missing SHA-1 fingerprint**: Android client ID must have the correct SHA-1
2. **Wrong bundle identifier**: iOS/Android client IDs must match your app.json exactly

### "redirect_uri_mismatch" Error
- This shouldn't occur with mobile client IDs
- If it does, verify the package name/bundle ID matches exactly

### "unauthorized_client" Error
- Make sure you're using the correct client ID for each platform
- Verify the package name/bundle ID matches exactly

## Testing

1. Test on a physical device (Google Sign-In doesn't work in simulators)
2. Make sure you're signed out of Google on the device
3. Check the console for any error messages
4. Verify the user is created in Firebase Authentication

## Security Notes

- Never commit your `.env` file to version control
- Use different OAuth client IDs for development and production
- Regularly rotate your OAuth credentials
- Monitor your app's OAuth usage in Google Cloud Console

## Benefits of This Approach

- **Simpler setup**: Uses Expo's built-in Google auth provider
- **Better integration**: Designed specifically for Expo apps
- **Automatic platform detection**: Handles iOS/Android differences automatically
- **Less code**: No need to manually handle OAuth flow
- **More reliable**: Uses Expo's tested authentication flow
