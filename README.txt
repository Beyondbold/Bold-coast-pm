BOLD COAST PROPERTY MANAGEMENT - WEBSITE FILES
===============================================

What's in here
--------------
index.html      The page itself (all the text lives here)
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

Before going live
-----------------
1. Facebook link: in index.html, search for "facebook.com" and replace it
   with the business page's full address.
2. Wording: check the service descriptions, the four "stops", the FAQ answers
   and the town list (search index.html for each town name) and adjust to how
   the business actually works.
3. Service details shown when a tab is clicked live at the top of script.js
   (the SERVICES list), along with the photo-stack captions (GALLERY).

About the work order form
-------------------------
"Tear off & send" opens the visitor's email app with the request filled in,
addressed to damon.barker9@gmail.com (change EMAIL at the top of script.js).
The visitor still has to press send in their email app. If you'd rather
requests arrive automatically, a free form service such as Formspree or
Netlify Forms can be connected later.

Fonts load from Google Fonts, so the page needs an internet connection to
show the stencil/marker lettering.
