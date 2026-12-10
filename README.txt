BOLD COAST PROPERTY MANAGEMENT - WEBSITE FILES
===============================================

What's in here
--------------
index.html      The homepage (all its text lives here)
services/       One page per service (bush-hogging.html, stump-grinding.html, ...)
404.html        "Page not found" page
sitemap.xml     List of pages for Google
robots.txt      Tells search engines they can crawl the site
vercel.json     Vercel settings (clean addresses like /services/stump-grinding)
site.webmanifest  App icon/name info for phones
styles.css      Colors, fonts, layout and animations
script.js       The moving parts: slideshow, flipping word, service tabs,
                road/excavator steps, photo stack, FAQ, work order form
images/         Photos, logo and icons

No build step and no libraries. It's plain HTML/CSS/JavaScript, so it runs on
any web host.

How to put it online
--------------------
Upload everything in this folder (keep the images folder next to index.html)
to the web host. Some simple options:
  - Netlify Drop (app.netlify.com/drop): drag this folder onto the page
  - GitHub Pages, Cloudflare Pages, or most standard web hosting plans
Then point the domain (boldcoastpropertymanagement.org or similar) at it
through the domain registrar.

To preview on a computer, just double-click index.html.

Google / SEO
------------
After the site is live at https://boldcoastpm.com:
1. Google Search Console (search.google.com/search-console): Add property >
   Domain > boldcoastpm.com. Add the TXT record it gives you in your domain's
   DNS settings (in Vercel if Vercel manages the domain). Click Verify.
2. In Search Console > Sitemaps, submit: sitemap.xml
3. In Search Console > URL inspection, paste the homepage address and click
   "Request indexing". Repeat for a couple of service pages.
4. Link the website from the Google Business Profile and the Facebook page.
5. If you add or change pages, update the dates in sitemap.xml.

Before going live
-----------------
1. Wording: check the service descriptions, the four "stops", the FAQ answers
   and the town list (search index.html for each town name) and adjust to how
   the business actually works.
2. Service details shown when a tab is clicked live at the top of script.js
   (the SERVICES list), along with the photo-stack captions (GALLERY).

About the work order form
-------------------------
Requests are emailed to the owner by a free Google Apps Script
(google-apps-script/Code.gs). Customers never see the Google account it runs
from. Setup, about 10 minutes:

1. Go to script.google.com > New project. Delete what's there and paste in
   everything from google-apps-script/Code.gs. Save (name it anything).
2. Choose "testSend" in the function menu at the top and click Run.
   Approve permissions (Advanced > Go to project > Allow; the
   "unverified app" warning is normal for your own script). A test email
   goes to YOUR account, not the owner's.
3. Deploy > New deployment > gear icon > Web app.
     Execute as: Me    Who has access: Anyone
   Click Deploy and copy the Web app URL (ends in /exec).
4. In script.js, paste that URL between the quotes on the SCRIPT_URL line.
   Upload script.js to GitHub. Done.

Optional: to keep a log of every request, make a Google Sheet, copy its ID
(the long part of its web address between /d/ and /edit) into SHEET_ID in
Code.gs, then Deploy > Manage deployments > edit > Version: New version.
Any later change to Code.gs also needs a new version to go live.

Until SCRIPT_URL is filled in, the form falls back to opening the visitor's
email app.

Fonts load from Google Fonts, so the page needs an internet connection to
show the stencil/marker lettering.
