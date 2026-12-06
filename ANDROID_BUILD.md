# Building the Metis Android APK

This project includes both **Progressive Web App (PWA)** support for immediate installation on Android and a complete **Capacitor native Android Studio project** (`/android`) to compile a standalone `.apk`.

## 1. Build the APK via GitHub Actions (No Local Android Studio Needed)

1. Push this project to a GitHub repository.
2. Open the **Actions** tab and run the **Build Android APK** workflow.
3. Optionally enter your deployed Metis backend URL (for example, your Vercel or Cloud Run URL) in `api_base_url` so `/api/*` requests from the APK reach your server.
4. Download `metis-android-apk` (`app-debug.apk`) from the workflow run artifacts and install it on your Android device.

## 2. Build the APK Locally (Android Studio / Gradle)

Requirements: **Node.js 22+**, **JDK 21**, and the **Android SDK** (via Android Studio).

```bash
# Point the APK at your deployed Metis backend API
export VITE_API_BASE_URL="https://your-deployed-metis-url"

# Build web assets, sync Capacitor, and compile the debug APK
npm run android:apk
```

The generated APK will be located at:
`android/app/build/outputs/apk/debug/app-debug.apk`

To open the project directly in Android Studio (for signed Play Store `.apk` / `.aab` releases):

```bash
npm run android:sync
npm run android:open
```

## 3. Install Directly on Android Now (PWA / WebAPK)

1. Open your deployed Metis URL in **Chrome on Android**.
2. Tap **Install App** in the Metis header (or **Chrome Menu -> Install app**).
3. Chrome installs Metis as a full-screen standalone app on your Android home screen.
