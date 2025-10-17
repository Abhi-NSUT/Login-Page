# Simple SSO Login Website

A clean and modern single sign-on (SSO) authentication website that supports Google Sign-In and demo login.

## Features

- ✨ Google OAuth 2.0 Sign-In integration
- 👤 Demo login for testing without OAuth setup
- 💾 Session persistence using localStorage
- 🎨 Modern, responsive UI design
- 🔒 Secure authentication flow

## Setup Instructions

### Option 1: Quick Demo (No Setup Required)

1. Open `index.html` in your web browser
2. Click "Continue as Demo User" to test the functionality immediately

### Option 2: Google Sign-In Setup

To enable Google Sign-In, you need to:

1. **Create a Google Cloud Project:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one

2. **Enable Google Sign-In API:**
   - Navigate to "APIs & Services" > "Library"
   - Search for "Google+ API" and enable it

3. **Create OAuth 2.0 Credentials:**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth client ID"
   - Choose "Web application"
   - Add authorized JavaScript origins:
     - For local development:
       - `http://localhost:8000`
       - `http://127.0.0.1:8000`
     - For GitHub Pages deployment:
       - `https://yourusername.github.io`
       - `https://yourusername.github.io/your-repo-name`
   - Add authorized redirect URIs (if needed; usually not required for Google Sign-In button)
   - Click "Save" and copy the generated Client ID

4. **Update the Code:**
   - Open `index.html`
   - Replace `YOUR_GOOGLE_CLIENT_ID` with your actual Client ID on line 15:
     ```html
     data-client_id="YOUR_ACTUAL_CLIENT_ID_HERE.apps.googleusercontent.com"
     ```

5. **Run the Application:**
   - Open `index.html` in a web browser, or
   - Use a local server:
     ```bash
     python3 -m http.server 8000
     # or
     python -m SimpleHTTPServer 8000
     ```
   - Navigate to `http://localhost:8000`

## File Structure

```
.
├── index.html      # Main HTML file with login UI
├── styles.css      # Styling for the application
├── script.js       # JavaScript for authentication logic
└── README.md       # This file
```

## How It Works

### Google Sign-In Flow:
1. User clicks the "Sign in with Google" button
2. Google's OAuth consent screen appears
3. User authorizes the application
4. Google returns a JWT token
5. The token is decoded to extract user information
6. User data is stored in localStorage
7. Profile page is displayed

### Demo Login Flow:
1. User clicks "Continue as Demo User"
2. Demo credentials are created
3. Data is stored in localStorage
4. Profile page is displayed

### Session Management:
- User data is persisted in browser's localStorage
- On page reload, the app checks for existing session
- Logout clears the localStorage and returns to login screen

## Security Notes

- This is a client-side demonstration
- For production use:
  - Implement server-side token validation
  - Use secure HTTP-only cookies instead of localStorage
  - Add CSRF protection
  - Implement proper session management
  - Use HTTPS

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Troubleshooting

**Google Sign-In button not appearing:**
- Ensure you've replaced `YOUR_GOOGLE_CLIENT_ID` with a valid Client ID
- Check browser console for errors
- Verify authorized origins in Google Cloud Console

**Button appears but doesn't work:**
- Check if third-party cookies are enabled
- Try in a different browser or incognito mode
- Verify the Client ID is correct

**Demo login not working:**
- Check browser console for JavaScript errors
- Ensure localStorage is not disabled

## License

Free to use for learning and demonstration purposes.

## Demo User Credentials

- `https://yourusername.github.io`
- `https://yourusername.github.io/sso-notes-app`

## Google Sign-In Setup (IMPORTANT)

If you want to use Google Sign-In, you must add your own Google Client ID to `index.html`:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create OAuth 2.0 credentials for a Web application
3. Add your GitHub Pages URL (e.g., `https://abhi-nsut.github.io`) as an authorized JavaScript origin
4. Copy your Client ID
5. Open `index.html` and replace:
   ```html
   data-client_id="YOUR_GOOGLE_CLIENT_ID"
   ```
   with your actual Client ID

Demo login will work for everyone without any setup.
