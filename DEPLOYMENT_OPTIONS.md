# Digital Ocean Deployment Options

## Overview
This application has been migrated to include OpenAI ChatKit, which requires an API route (`/api/create-session`). There are two deployment approaches for Digital Ocean:

---

## Option 1: Static Export (Current Configuration) ⚠️

**Status**: Currently configured, but may need adjustment

### Configuration
- `output: 'export'` in next.config.js
- `distDir: "_static"`
- Serves static HTML/CSS/JS files

### Pros
- ✅ Fast loading
- ✅ Lower cost
- ✅ Simple CDN deployment
- ✅ Your current setup maintained

### Cons
- ⚠️ API routes with static export require Edge Runtime
- ⚠️ May not work with all Digital Ocean configurations
- ⚠️ Limited server-side functionality

### How to Use
1. Keep current configuration
2. Build: `npm run build`
3. Start: `npm start`
4. Digital Ocean will serve from `_static` directory

### If API Route Doesn't Work
If `/api/create-session` fails in production, switch to Option 2.

---

## Option 2: Node.js Server (Recommended for Full Functionality) ✅

**Status**: Ready to switch if needed

### Required Changes
Update `next.config.js`:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
    // Remove or comment out these lines:
    // output: 'export',
    // distDir: "_static",
    
    images: {
        unoptimized: true
    },
    webpack: (config) => {
        config.resolve.alias = {
            ...(config.resolve.alias ?? {}),
        };
        return config;
    },
}

module.exports = nextConfig
```

Update `package.json` scripts:
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",  // Changed from custom sammy.js script
    "lint": "eslint"
  }
}
```

### Digital Ocean App Platform Settings
1. **Runtime**: Node.js
2. **Build Command**: `npm run build`
3. **Run Command**: `npm start`
4. **Port**: Set via environment variable (Next.js uses PORT automatically)

### Pros
- ✅ Full API route support
- ✅ Server-side rendering available
- ✅ More flexible for future features
- ✅ Native Next.js deployment

### Cons
- ⚠️ Slightly higher resource usage
- ⚠️ May cost slightly more than static hosting

---

## Recommended Deployment Strategy

### Phase 1: Test Current Setup (Static Export)
1. Deploy with current configuration
2. Test if `/api/create-session` works
3. Check browser console and network tab
4. Test ChatKit functionality

### Phase 2: Switch if Needed
If API route fails:
1. Update `next.config.js` (remove `output: 'export'`)
2. Update `package.json` start script
3. Redeploy to Digital Ocean
4. Configure as Node.js app in Digital Ocean

---

## Environment Variables (Both Options)

Required in Digital Ocean App Platform:

```env
# Required
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_CHATKIT_WORKFLOW_ID=wf_...

# Optional
CHATKIT_API_BASE=https://api.openai.com
PORT=8080  # Digital Ocean sets this automatically
```

---

## Testing Locally

### Test Static Export
```bash
npm run build
npm start
# Visit http://localhost:8080
```

### Test Node.js Server
First, modify next.config.js as described in Option 2, then:
```bash
npm run build
npm run start  # Uses Next.js start
# Visit http://localhost:3000
```

---

## Troubleshooting

### API Route Returns 404
**Symptom**: `/api/create-session` returns 404 in production
**Solution**: Switch to Option 2 (Node.js Server)

### ChatKit Not Loading
**Symptom**: ChatKit widget doesn't appear
**Solutions**:
1. Check environment variables are set
2. Verify `NEXT_PUBLIC_CHATKIT_WORKFLOW_ID` starts with `wf_`
3. Check browser console for errors
4. Verify OpenAI API key is valid

### Build Fails
**Symptom**: Build process fails on Digital Ocean
**Solutions**:
1. Verify all dependencies are in `package.json`
2. Check Node.js version (requires 20.x+)
3. Review Digital Ocean build logs
4. Try building locally first: `npm run build`

### Session Creation Fails
**Symptom**: API returns 500 error
**Solutions**:
1. Verify `OPENAI_API_KEY` is set correctly
2. Check API key has necessary permissions
3. Verify workflow ID is valid
4. Check Digital Ocean logs: `doctl apps logs <app-id>`

---

## Monitoring

### Key Metrics to Watch
- API route response time (`/api/create-session`)
- ChatKit script load time
- Session creation success rate
- Error logs in Digital Ocean dashboard

### Logging
The app logs important events:
- Session creation attempts
- ChatKit initialization
- Widget actions
- Errors and warnings

Check logs in Digital Ocean dashboard under your app's "Runtime Logs" section.

---

## Cost Considerations

### Static Export (Option 1)
- Lower cost (if it works)
- Billed as static site
- Minimal server resources

### Node.js Server (Option 2)
- Standard app pricing
- More resources = slightly higher cost
- Still economical for small/medium traffic

**Recommendation**: Start with Option 1, switch to Option 2 if needed. The cost difference is typically minimal for the functionality gained.

---

## Future Enhancements

If you switch to Option 2 (Node.js Server), you can add:
- Server-side rendering for better SEO
- Middleware for authentication
- More complex API routes
- Database connections
- Real-time features with WebSockets

---

## Support & Resources

- [Next.js Static Exports](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [Digital Ocean App Platform Docs](https://docs.digitalocean.com/products/app-platform/)
- [OpenAI ChatKit Documentation](https://platform.openai.com/docs/chatkit)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

---

## Quick Decision Guide

**Choose Option 1 (Static Export) if:**
- You want to keep your current deployment setup
- Your app has low complexity
- Cost is a primary concern
- You're willing to test and potentially switch

**Choose Option 2 (Node.js Server) if:**
- You need guaranteed API route support
- You want more flexibility for future features
- You prefer a standard Next.js deployment
- You need server-side functionality

**My Recommendation**: Start with Option 1 since it's already configured. If the API route doesn't work in production, switching to Option 2 is straightforward and takes just a few minutes.

