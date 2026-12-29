# Go-live checklist (Webflow → this Next.js site)

Nothing here is needed for local dev or staging previews. Do it when the site is about to replace speechacademyasiaupperthomson.com.

## 1. Environment variables (production host)

| Variable | Value | What breaks without it |
|---|---|---|
| `SMTP_USER` | `admin@speechacademyasiaupperthomson.com` | Every enquiry shows "please WhatsApp us" and isn't emailed |
| `SMTP_PASS` | 16-character Google **App Password** for `SMTP_USER` (see below) | Same as above |
| `ENQUIRY_TO` | *(optional)* comma-separated inboxes; defaults to `SMTP_USER` | — |
| `NEXT_PUBLIC_GTM_ID` | `GTM-N47FNTHJ` | No GA4 / GTM tracking at all |
| `NEXT_PUBLIC_META_PIXEL_ID` | `919502757264573` | No Meta Pixel (ads lose conversion data) |
| `MAINTENANCE_MODE` | `off` | Every page shows the "under maintenance, WhatsApp us" page (on by default; see `src/proxy.ts`) |

- `NEXT_PUBLIC_*` values are baked in at **build** time: set them, then redeploy.
- Set the two tracking IDs on **production only**, so staging traffic and test enquiries stay out of the real analytics.
- **Staging only:** set `STAGING_PASSWORD` (one shared password for everyone) and `MAINTENANCE_MODE=off`, then restart. Never set `STAGING_PASSWORD` in production: it puts the login in front of the live site.
- `SMTP_*` can also go on staging if you want to test real delivery there.

- [ ] `SMTP_USER` set
- [ ] `SMTP_PASS` set
- [ ] `ENQUIRY_TO` set (only if someone other than admin@ should receive enquiries)
- [ ] `NEXT_PUBLIC_GTM_ID` set (production only)
- [ ] `NEXT_PUBLIC_META_PIXEL_ID` set (production only)
- [ ] `MAINTENANCE_MODE=off` set (the site is hidden behind the maintenance page until this is done)
- [ ] Redeployed after setting them

### Getting the SMTP App Password

1. Sign in to Google as `admin@speechacademyasiaupperthomson.com`.
2. Turn on 2-Step Verification (Google Account → Security).
3. Go to <https://myaccount.google.com/apppasswords> → create one called "SAA website".
4. Paste the 16 characters into `SMTP_PASS` (spaces are fine; they're stripped).

If the App Passwords page says it's unavailable, the Google Workspace admin must allow app passwords / 2-Step Verification for the account.

## 2. Verify after deploying

- [ ] Submit a test enquiry on the live site → email arrives in the `ENQUIRY_TO` inbox, and "Reply on WhatsApp" / Reply-To work
- [ ] GTM Preview mode: `generate_lead` fires on enquiry success, `whatsapp_click` on any WhatsApp link
- [ ] Meta Pixel Helper (Chrome extension): `PageView`, `Lead`, `Contact` fire, each **once**
- [ ] Old Webflow URLs redirect (`/home`, `/admissions`, `/holiday-workshops`, `/academics`, …), see `next.config.ts`. `/free-trial-class` is a real page here, so check it loads and its form sends

## 3. Analytics setup (GTM / GA4)

- [ ] GTM: Data Layer Variables `lead_source`, `programme`, `link_url`, `link_location`
- [ ] GTM: Custom Event triggers `generate_lead` and `whatsapp_click`
- [ ] GTM: GA4 Event tag for each trigger (confirm a GA4 configuration tag exists in the container)
- [ ] GTM: remove any Meta Pixel tag in the container (the site loads the pixel itself, so this would double-count)
- [ ] GTM: Publish the container
- [ ] GA4 Admin → Events: mark `generate_lead` and `whatsapp_click` as key events

## 4. Search & local SEO (right after launch)

- [ ] Google Search Console: submit `https://www.speechacademyasiaupperthomson.com/sitemap.xml`
- [ ] Rich Results Test (<https://search.google.com/test/rich-results>) on the homepage and one programme page: business and Course markup detected, no errors
- [ ] Google Business Profile: add the website link; make Monday hours match the site (9:30 am). Name, address and phone in `src/lib/site.ts` must match the profile exactly
- [ ] Check the map pin: `contact.geo` in `src/lib/site.ts` comes from the Google listing; confirm it's on the building
- [ ] After ~28 days: check real-user Core Web Vitals in Search Console (programme pages had a simulated mobile LCP of ~3.6 s in local Lighthouse tests)

## 5. Cutover

- [ ] Inner pages un-paused and nav/footer `#` links pointed at real pages
- [ ] Export Webflow form submissions (Webflow → Site settings → Forms) before cancelling anything
- [ ] Repoint DNS in Cloudflare from Webflow to the new host
- [ ] Confirm the new site is serving on the real domain (HTTPS included)
- [ ] Only then cancel the Webflow plan
