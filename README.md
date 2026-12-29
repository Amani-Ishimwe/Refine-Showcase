# Amani Samuel portfolio

Home and Work read published content from Supabase. The editor lives at /admin. The bundled src/defaults.json supplies the starting content and a fallback if the API is unavailable.

## Local preview

Use Node 22 or newer. Run npm ci and npm run dev, then visit /admin on localhost or 127.0.0.1. Set ADMIN_PASSWORD to a long random password in .env.local and restart Vite. The local editor requires it on every load. Local editing sessions expire after one hour. Keep this variable out of client-side VITE_ settings. With no Supabase settings, Save locally writes only to that browser and origin. Browser storage is limited, so use small images or HTTPS links. Export JSON to transfer changes. Production builds disable local editing.

## Enable publishing on Vercel or Netlify

1. Create a dedicated Supabase project. In Authentication create your confirmed email/password user and disable public signups. Copy the user UUID.
2. Run supabase.sql once in the SQL Editor. Then run the following statement with your own user UUID in place of YOUR-UUID.

    insert into public.portfolio_owners (id) values ('YOUR-UUID');

3. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY from the project's API settings to your host's build environment. Use the public publishable key only. Never put a secret or service role key in Vite variables. To connect the development server, set the same variables in .env.local and restart it. Connected local edits publish to that same project.
4. Use npm run build and publish dist. The repository includes Vercel and Netlify routing for /admin and /work. Redeploy after setting the variables.
5. Sign in at /admin. Import an exported draft if desired, edit the fields, then publish. Check the site in a private window. Content changes take effect on page load or window focus without a rebuild. Check the owner UUID if access is denied.

## Editing

Use the tabs to edit profile, studios, social links, Work and page metadata. Expand a row to edit, reorder or remove it. Add work as a screen, product or note. Image fields accept site paths, HTTPS URLs or PNG, JPEG and WebP files up to 5 MB. Connected uploads are immediately public, even before publishing. Removing an entry does not delete stored files. Delete unused images through Storage after checking references. Exported JSON references hosted images by URL, so back up the bucket separately.

The editor saves all tabs together. Export before leaving if you want to keep unpublished edits. If another editor publishes first, export your draft, reload and reconcile changes before publishing. Never include private information in public content. Browser metadata updates at runtime. Social crawlers that skip JavaScript use index.html.

## Checks

Run npx tsc --noEmit and npm run build. Run npm run preview to test the production bundle.
