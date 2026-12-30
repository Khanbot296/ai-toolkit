# AI HUB

## Production Deployment (Netlify)

The AI HUB Admin Panel is protected by secure, server-side authentication.

### Required Environment Variables

To enable the Admin Panel in your production environment (such as Netlify), you MUST set the following environment variables in your deployment platform's configuration dashboard:

- `ADMIN_PASSWORD` - The secure password required to log in to the Admin Panel.
- `ADMIN_SECRET` - A long, secure random string used to sign the secure session tokens.

**Netlify Configuration Steps:**
1. Open your project in the Netlify Dashboard.
2. Go to **Site Configuration** > **Environment variables**.
3. Add the `ADMIN_PASSWORD` and `ADMIN_SECRET` variables.
4. Set the values to your desired secure credentials.
5. Trigger a new deployment (or clear cache and deploy) for the changes to take effect in the Netlify serverless functions runtime.

Do NOT add these variables directly to your frontend code, HTML, or commit them to version control. They must remain securely stored on the server side.
