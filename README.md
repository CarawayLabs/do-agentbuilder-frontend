# Caraway's Agent Builder Chat UI

A Next.js application for building agent chat interfaces powered by OpenAI ChatKit, deployed on Digital Ocean App Platform.

## Features

- 🤖 OpenAI ChatKit integration for intelligent chat interactions
- 🎨 Dark/Light mode support with system preference detection
- 📱 Responsive design with Tailwind CSS v4
- 🔒 Secure session management with HTTP-only cookies
- 📎 File upload support
- 🚀 Optimized for Digital Ocean App Platform deployment

## Prerequisites

- Node.js 20.x or later
- npm or yarn
- OpenAI API Key
- OpenAI ChatKit Workflow ID

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Required: Your OpenAI API Key
OPENAI_API_KEY=your_openai_api_key_here

# Required: Your ChatKit Workflow ID
NEXT_PUBLIC_CHATKIT_WORKFLOW_ID=wf_your_workflow_id_here

# Optional: ChatKit API Base (defaults to https://api.openai.com)
# CHATKIT_API_BASE=https://api.openai.com
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Building for Production

### Local Build

```bash
npm run build
```

This will create a static export in the `_static` directory.

### Test Production Build Locally

```bash
npm start
```

This will run the sammy.js startup script and serve the static files on port 8080 (or the PORT environment variable).

## Deployment to Digital Ocean

This application is configured for deployment to Digital Ocean App Platform with static site export.

### Configuration

The `next.config.js` is already configured with:
- `output: 'export'` - Enables static site generation
- `distDir: "_static"` - Output directory for Digital Ocean
- `images.unoptimized: true` - Required for static export

### Environment Variables in Digital Ocean

In your Digital Ocean App Platform settings, add the following environment variables:

1. `OPENAI_API_KEY` - Your OpenAI API key (encrypted)
2. `NEXT_PUBLIC_CHATKIT_WORKFLOW_ID` - Your ChatKit workflow ID
3. `PORT` - (Optional) Port number, defaults to 8080

### Build Command

```
npm run build
```

### Run Command

```
npm start
```

## Project Structure

```
do-agentbuilder-frontend/
├── app/
│   ├── api/
│   │   └── create-session/
│   │       └── route.ts          # API route for ChatKit session creation
│   ├── App.tsx                    # Main app component
│   ├── globals.css                # Global styles with Tailwind
│   ├── layout.tsx                 # Root layout with ChatKit script
│   └── page.tsx                   # Home page
├── components/
│   ├── ChatKitPanel.tsx           # ChatKit integration component
│   └── ErrorOverlay.tsx           # Error display component
├── hooks/
│   └── useColorScheme.ts          # Color scheme management hook
├── lib/
│   └── config.ts                  # ChatKit configuration
├── public/
│   └── background.jpg             # Static assets
├── next.config.js                 # Next.js configuration
├── tsconfig.json                  # TypeScript configuration
├── postcss.config.mjs             # PostCSS configuration for Tailwind
├── eslint.config.mjs              # ESLint configuration
├── package.json                   # Dependencies and scripts
└── sammy.js                       # Startup script for Digital Ocean
```

## Customization

### ChatKit Configuration

Edit `lib/config.ts` to customize:
- Starter prompts
- Greeting message
- Placeholder text
- Theme colors and styling

### Styling

The application uses Tailwind CSS v4. Global styles are in `app/globals.css`.

## Security Features

- HTTP-only cookies for session management
- Secure flag enabled in production
- OWASP Top 10 security recommendations enforced
- Edge runtime for API routes
- SameSite cookie protection

## Troubleshooting

### ChatKit Not Loading

1. Verify `NEXT_PUBLIC_CHATKIT_WORKFLOW_ID` is set correctly
2. Check browser console for script loading errors
3. Ensure ChatKit CDN script is accessible

### API Route Errors

1. Verify `OPENAI_API_KEY` is set in environment variables
2. Check Digital Ocean logs for detailed error messages
3. Ensure the workflow ID is valid

### Build Errors

1. Run `npm install` to ensure all dependencies are installed
2. Check TypeScript errors with `npm run lint`
3. Verify Node.js version is 20.x or later

## License

ISC

## Support

For issues or questions, please contact the development team.
