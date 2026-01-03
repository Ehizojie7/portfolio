# Quick Setup Guide

## Fixing the 500 Error

The 500 error you're seeing is because the `RESEND_API_KEY` environment variable is not set. Here's how to fix it:

### Step 1: Create `.env.local` file

In the root directory of your project, create a file named `.env.local` (not `.env.local.example`).

### Step 2: Get your Resend API Key

1. Go to [https://resend.com](https://resend.com) and sign up (it's free)
2. Once logged in, go to [API Keys](https://resend.com/api-keys)
3. Click "Create API Key"
4. Give it a name (e.g., "Portfolio Contact Form")
5. Copy the API key (it starts with `re_`)

### Step 3: Add the API key to `.env.local`

Open `.env.local` and add:

```
RESEND_API_KEY=re_your_actual_api_key_here
```

Replace `re_your_actual_api_key_here` with the actual key you copied.

### Step 4: Restart your dev server

1. Stop your current dev server (Ctrl+C or Cmd+C)
2. Start it again: `npm run dev`
3. Try submitting the form again

## Testing Locally

Once you've set up the API key:

1. Make sure `.env.local` exists with your `RESEND_API_KEY`
2. Restart the dev server
3. Go to http://localhost:3000
4. Fill out the contact form
5. Submit it
6. Check your email at `ehizzgabriel@gmail.com`

## Deploying to Netlify

### Before deploying:

1. Make sure your code is pushed to GitHub

### On Netlify:

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. **Important**: Before deploying, go to:
   - Site settings → Environment variables
   - Add: `RESEND_API_KEY` = `your_api_key_here`
   - Click "Save"
5. Go back and click "Deploy site"

The `netlify.toml` file is already configured, so Netlify will automatically:
- Use the correct build command
- Install the Next.js plugin
- Deploy your site correctly

## Deploying to Vercel

### Before deploying:

1. Make sure your code is pushed to GitHub

### On Vercel:

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. **Important**: Before deploying, go to:
   - Settings → Environment Variables
   - Add: `RESEND_API_KEY` = `your_api_key_here`
   - Select all environments (Production, Preview, Development)
   - Click "Save"
5. Click "Deploy"

## Troubleshooting

### Still getting 500 error?

1. **Check your `.env.local` file**:
   - Make sure it's in the root directory (same level as `package.json`)
   - Make sure there are no spaces around the `=` sign
   - Make sure you restarted the dev server after creating it

2. **Check your API key**:
   - Make sure it starts with `re_`
   - Make sure you copied the entire key
   - Try creating a new API key in Resend

3. **Check the terminal**:
   - Look for error messages when you submit the form
   - The error message should now tell you if the API key is missing

4. **Check browser console**:
   - Open Developer Tools (F12)
   - Go to Network tab
   - Submit the form
   - Click on the `/api/contact` request
   - Check the Response tab for error details

### Email not sending?

1. Check your Resend dashboard for any errors
2. Make sure your Resend account is verified
3. Check that you haven't exceeded Resend's free tier limits (100 emails/day)

