# Ehizojie Portfolio

A modern, responsive portfolio website built with Next.js and Tailwind CSS, showcasing web and mobile applications.

## Features

- 🎨 Modern and responsive design
- ⚡ Built with Next.js 14 and React
- 🎭 Beautiful animations and transitions
- 📱 Mobile-first responsive layout
- 🌐 Showcases both web and mobile projects
- 📧 Contact form for inquiries

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Set up environment variables for email functionality:
   - Copy `.env.local.example` to `.env.local`
   - Get your Resend API key from [https://resend.com/api-keys](https://resend.com/api-keys)
   - Add your API key to `.env.local`:
     ```
     RESEND_API_KEY=re_your_api_key_here
     ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Email Setup

The contact form uses [Resend](https://resend.com) to send emails. To set it up:

1. **Create a Resend account**: Sign up at [https://resend.com](https://resend.com)
2. **Get your API key**: Go to [API Keys](https://resend.com/api-keys) and create a new API key
3. **Add to environment variables**: Create a `.env.local` file in the root directory and add:
   ```
   RESEND_API_KEY=re_your_api_key_here
   ```
4. **Verify your domain** (optional but recommended): For production, you should verify your domain with Resend to use a custom "from" email address instead of `onboarding@resend.dev`

**Note**: The contact form will send emails to `ehizzgabriel@gmail.com`. You can change this in `app/api/contact/route.ts`.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts  # API route for contact form
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── Navbar.tsx        # Navigation bar
│   ├── Hero.tsx          # Hero section
│   ├── About.tsx         # About section
│   ├── Projects.tsx      # Projects showcase
│   ├── Contact.tsx       # Contact form
│   └── Footer.tsx        # Footer
├── data/
│   └── projects.ts       # Project data
└── public/               # Static assets
```

## Customization

### Update Project Information

Edit `data/projects.ts` to add, remove, or modify projects.

### Update Personal Information

- Edit `components/About.tsx` for your bio and skills
- Edit `components/Hero.tsx` for the hero section
- Edit `components/Contact.tsx` for social media links

### Styling

The project uses Tailwind CSS. Customize colors and styles in:
- `tailwind.config.js` for theme configuration
- `app/globals.css` for global styles and animations

## Deployment

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Add your `RESEND_API_KEY` environment variable in Vercel's project settings (Settings → Environment Variables)
4. Vercel will automatically detect Next.js and deploy

### Deploy to Netlify

To deploy to Netlify:

1. **Push your code to GitHub**

2. **Sign up/Login to Netlify**: Go to [https://netlify.com](https://netlify.com)

3. **Import your repository**:
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select your repository

4. **Configure build settings** (usually auto-detected):
   - Build command: `npm run build`
   - Publish directory: `.next`

5. **Add environment variable**:
   - Go to Site settings → Environment variables
   - Add `RESEND_API_KEY` with your API key value
   - Click "Save"

6. **Deploy**: Netlify will automatically build and deploy your site

**Note**: The `netlify.toml` file is already configured for Next.js. Netlify will use the `@netlify/plugin-nextjs` plugin automatically.

### Troubleshooting Email Issues

If you're getting a 500 error when submitting the contact form:

1. **Check if API key is set locally**:
   - Make sure you have a `.env.local` file in the root directory
   - Verify it contains: `RESEND_API_KEY=re_your_actual_key_here`
   - Restart your dev server after creating/updating `.env.local`

2. **Verify your Resend API key**:
   - Go to [https://resend.com/api-keys](https://resend.com/api-keys)
   - Make sure your API key is active
   - Copy the full key (starts with `re_`)

3. **Check the browser console**:
   - Open Developer Tools (F12)
   - Check the Network tab for the `/api/contact` request
   - Look at the error response for more details

4. **Check server logs**:
   - In your terminal where `npm run dev` is running
   - Look for error messages when submitting the form

5. **For production (Vercel/Netlify)**:
   - Make sure you've added `RESEND_API_KEY` in the platform's environment variables
   - Redeploy after adding the environment variable

### Other Platforms

You can also deploy to:
- AWS Amplify
- Railway
- Render
- Any platform that supports Next.js

## License

This project is open source and available under the MIT License.

# portfolio
