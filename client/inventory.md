# Inventory: anatomicus.ch (as of 16.12.2026)

Read-only check of the live site and its public JavaScript. Nothing was submitted, booked or logged into.
Source code added below (`react-master.zip`). Not seen: the database, anything behind a login.

## Short version
This is not a brochure site with a booking widget. It is a custom web app that runs the practice:
booking, patient accounts, vouchers, invoices, health forms, journal, cash register, accounting.

## Technology
- Frontend: React single-page app (Vite build, MUI, react-router, i18next)
- Backend: PHP under `/api/`, about 40 scripts; hosting nginx + Plesk
- Previous redesign: the partner page links teladesign.ch

## Business (from the site)
- Anatomicus Medizinische Massage GmbH, CHE-303.755.510, Albina Schiltknecht
- Europa-Strasse 3, 8152 Glattbrugg
- 044 593 73 37, 076 625 45 55 (also WhatsApp), info@anatomicus.ch
- Mon–Sat 09:30–19:30 (from the structured data)
- EMR certified, Helsana partner

## Pages
| Area | Routes |
|---|---|
| Public | `/` `/therapies` `/therapy?therapyid=N` `/pricing` `/vouchers` `/about` `/partners` `/refund` `/contacts` `/jobs` `/impressum` `/agb` |
| Booking and login | `/bookoptions` `/book` `/account` `/bookings` `/auto-login` |
| Staff | `/admin` `/bookingList` `/clientList` `/journal` `/drawingBoard` `/operationPlan` `/absences` `/todo` `/activeRoles` `/performance` `/cashRegister` `/voucherManagement` |

### Therapies (13)
Classic, sports, manual lymph drainage, foot reflexology, headache, connective tissue, anti-stress,
pregnancy, electrotherapy, fascia, cupping, kinesio, trigger point.

### Prices (seen on classic massage)
25 min CHF 75, 55 min CHF 140, 85 min CHF 215

## Languages
de, en, ru, fr, it, es. Chosen from the browser language, fallback German.
No separate URLs per language. Texts live in the JavaScript bundle.

## Features
- **Booking:** duration and therapy, day and time filters, next free slots; change and cancel
- **Accounts:** email + password, emailed login link
- **Vouchers:** request form; pay in person or by invoice; email or post; online payment unavailable
- **Payments recorded:** cash, card, Twint, voucher
- **PDFs:** invoices, vouchers, health form, accounting
- **Staff:** client list, journal, body drawings, week and operation plan, absences, todos, roles, performance, cash counting, accounting export
- **Scheduled jobs:** `/api/scheduledJobs.php`

## Third parties
Google Fonts, Google Maps embed, Google Analytics (gtag, with consent setting), links to Facebook,
Instagram, LinkedIn, TikTok, WhatsApp, Helsana.

## Problems found
**Search**
- Same title on every page tested; one description in the HTML
- Page content only exists after JavaScript runs; `<html lang="en">` is fixed
- Only one URL for six languages, so other languages cannot rank separately
- Sitemap misses `/therapies`, `/agb` and therapies 10–13
- Several H1s on home, about and vouchers

**Content and accessibility**
- German text shows in the English view ("Massagen & Therapien", about page introduction)
- Images without alt text on most pages

**Privacy**
- Google Fonts and the Maps embed load before any cookie choice

## Source code (react-master.zip, the current version)
- Files dated 06.12.2026; Vite, React and `/api/Booking/` match the live site
- About 31,000 lines of frontend code and 11,000 lines of PHP (without libraries)
- PHP with namespaces and `bootstrap.php`; TCPDF, PHPMailer, Swiss QR bill
- Deployed by FTP with WinSCP scripts
- No database schema or dump found, so it cannot run locally yet
- `react-main.zip` is an older version (04.10.2026). Do not use it.

## Security (read in the code, not tested against the live site)
The unauthenticated SQL injection in `sendLoginLink.php` found in the old version is **fixed** here.

Still open:
1. **Login attempts store the typed password in plain text** (`api/Authentication/LoginAttemptManager.php`).
2. Anyone who knows an email address can clear that account's password (`UserRepository::updateTempPassword`,
   reached from `sendLoginLink.php` and `init.php`).
3. Email links take the host name from the request (`api/UrlHelper.php`). Risky unless the server only
   answers to its own domain.
4. `api/scheduledJobs.php` has no access check (it sends reminder emails).
5. `Booking/bookingChange.php` and `therapist/cancel-email.php` paste `bookingId` into a query (staff login needed).
6. `publish-*.txt` hold FTP passwords. Keep them out of Git and shared zips.

Access checks were reviewed across the old version only; recheck them before changing the backend.

## Recommendation
1. Rebuild only the **public pages** in Astro, with a URL per language.
2. **Keep the PHP backend and the existing React app** for booking, accounts and staff, restyled to match.
3. Redirect old URLs (`/therapy?therapyid=1` → a named page) on the server.

Rewriting booking and the staff tools would be a separate project with real risk to daily operations.

## Open questions
- Can we get the database structure (no patient data)?
- What is wrong with the current site; what should the rebuild achieve?
- Are all six languages still wanted? Who checks the translations?
- Who edits texts and prices today (admin panel or code)?
