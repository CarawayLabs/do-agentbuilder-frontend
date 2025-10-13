# Debug Logging Setup

## Overview
Comprehensive debug logging has been added throughout the application to help troubleshoot issues.

## Environment Variables

### Required Variables
Add these to your DigitalOcean App Platform environment variables:

1. **`OPENAI_API_KEY`** (Encrypted/Secret)
   - Your OpenAI API key
   - Required for ChatKit session creation

2. **`NEXT_PUBLIC_CHATKIT_WORKFLOW_ID`**
   - Your ChatKit workflow ID from the OpenAI dashboard
   - Format: `wf_xxxxxxxxxx`

### Optional Debug Variables

3. **`NEXT_PUBLIC_DEBUG_MODE`** (Optional)
   - Set to `"true"` to enable debug logging in production
   - Default: automatically enabled in development, disabled in production
   - **⚠️ Set this to `"true"` in DigitalOcean to see logs**

4. **`CHATKIT_API_BASE`** (Optional)
   - Override the OpenAI API base URL if needed
   - Default: `https://api.openai.com`

## Setting Environment Variables in DigitalOcean

1. Go to your app in the DigitalOcean dashboard
2. Navigate to **Settings** → **App-Level Environment Variables**
3. Add each variable:
   - Click **Edit**
   - Add new environment variable
   - For `OPENAI_API_KEY`, mark it as **Encrypted**
   - For `NEXT_PUBLIC_DEBUG_MODE`, set value to `true`

## Debug Logging Features

### What's Being Logged

The application now logs detailed information about:

1. **Component Lifecycle**
   - Component mounting/unmounting
   - State changes
   - Render cycles

2. **ChatKit Integration**
   - Script loading status
   - Session initialization
   - Client secret requests
   - API responses
   - Tool invocations
   - Theme changes
   - Error states

3. **API Routes**
   - Request handling
   - OpenAI API calls
   - Response status
   - Error details

4. **Color Scheme**
   - Preference changes
   - System theme detection
   - Document application

### Log Format

All logs follow this format:
```
[TIMESTAMP] [CONTEXT] MESSAGE {data}
```

Example:
```
[2025-10-13T03:10:15.123Z] [ChatKitPanel] Component mounted
[2025-10-13T03:10:15.234Z] [ChatKitPanel] getClientSecret invoked { currentSecretPresent: false, workflowId: "wf_abc123" }
```

### Log Contexts

- `App` - Main application component
- `ChatKitPanel` - ChatKit integration component
- `ErrorOverlay` - Error display component
- `useColorScheme` - Color scheme hook
- `create-session` - API route for session creation

## Viewing Logs

### In DigitalOcean
1. Go to your app
2. Click on **Runtime Logs** tab
3. Logs will stream in real-time
4. Look for lines with timestamps and context tags

### In Browser Console (for client-side logs)
1. Open browser DevTools (F12)
2. Go to **Console** tab
3. Filter by your app's domain

## Troubleshooting Common Issues

### "Loading assistant session..." then blank screen

Check logs for:
1. **Workflow configuration**: `[ChatKitPanel] Checking workflow configuration`
   - Should show `isWorkflowConfigured: true`
   
2. **Session creation**: `[create-session] Session created successfully`
   - Should show `hasClientSecret: true`
   
3. **Script loading**: `[ChatKitPanel] ChatKit script loaded successfully`
   - Confirms the ChatKit SDK loaded

4. **Render state**: `[ChatKitPanel] Render state`
   - Check `hasControl`, `isInitializingSession`, `hasError`

### Missing Environment Variable
Look for:
```
[ERROR] [ChatKitPanel] Workflow not configured
[ERROR] [create-session] Missing OPENAI_API_KEY environment variable
```

### API Errors
Look for:
```
[ERROR] [create-session] OpenAI ChatKit session creation failed
```
Check the associated error details for status codes and messages.

## Disabling Debug Logs

To disable debug logging in production:
1. Remove or set `NEXT_PUBLIC_DEBUG_MODE=false` in environment variables
2. Redeploy the app

Note: Error logs will always be shown regardless of debug mode.

