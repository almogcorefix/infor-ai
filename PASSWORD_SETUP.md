# Password Protection Setup

Your INFOR-AI platform now includes basic password protection to secure your demo.

## Quick Setup

1. **Create your environment file:**
   ```bash
   cp env.example .env.local
   ```

2. **Set your password:**
   Edit `.env.local` and set your desired password:
   ```env
   INFOR_AI_PASSWORD=your_secure_password_here
   ```

3. **Restart your development server:**
   ```bash
   npm run dev
   ```

## How It Works

- **Password Gate**: All pages are now protected by a password screen
- **Session Storage**: Once authenticated, users stay logged in for the browser session
- **Environment Variable**: Password is securely stored in your `.env.local` file
- **API Route**: `/api/auth/verify` handles password verification

## Security Features

✅ **Environment Variable Protection** - Password never exposed in code  
✅ **Session-based Authentication** - No need to re-enter password  
✅ **Clean UI** - Professional login screen with INFOR branding  
✅ **Error Handling** - Clear feedback for invalid passwords  
✅ **Auto-focus** - Smooth user experience  

## Example Passwords

For demo purposes, you might use:
- `demo2025`
- `infor-ai-demo`
- `ma-platform-2025`

## Production Notes

- Never commit your `.env.local` file to version control
- Use a strong, unique password for production deployments
- Consider additional security measures for production use

## Removing Password Protection

To disable password protection, simply remove the `<PasswordGate>` wrapper from `app/layout.tsx`.
