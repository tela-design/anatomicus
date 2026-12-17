# Going live (not tested on the real server yet)

The new public pages and the old app live in the same web folder.

1. Try everything on test.anatomicus.ch first. Keep a copy of the current live folder.
2. Build the app as today. Upload it, but rename its `index.html` to `app.html`. Do not upload the app's
   `.htaccess`, `robots.txt`, `sitemap.xml` or favicons.
3. `npm run build && npm run check`, then upload everything in `dist/` over it, including `.htaccess`.
4. Test: an old address redirects, `/bookoptions` opens the app, login works, a test booking works,
   `/api/...` still answers, the language switch works.

## Design preview off
- Set `prototype: false` in `src/data/site.ts` before building for the server. With `true`, mockup screens
  for booking, account and staff are built at the same addresses as the real app.

## Check on the server first
- The hosting runs nginx with Plesk. The rules need Apache to serve the files: in Plesk, check that nginx
  passes static files to Apache. If the site loops on https, remove the HTTPS rule in `.htaccess`.
- Accept the cookie banner and check the browser console for blocked Google requests.

## Still to change in the app (not part of this repo)
- **Before go-live:** in `src/google/cookieConsentBanner.jsx` use `if (consentGiven === 'accepted')`. Today a
  visitor who declines still gets Google's tag as soon as they open the booking page.
- Its header links and its own home page still show the old public pages when you navigate inside the app.
  Point those links to the new pages with normal page loads, and restyle the app to match.
- Upload scripts (`publish-*.txt`) need the rename from step 2.
