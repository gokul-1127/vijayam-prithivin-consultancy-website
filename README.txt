# VPIC Website Starter

This is an initial static website concept for Vijayam-Prithivin Academic & Industrial Consultants.

## Files
- `index.html` – website structure and content
- `styles.css` – responsive visual design
- `script.js` – mobile navigation and current year
- `assets/vpic-logo-extracted.png` – cropped emblem extracted from the client-provided visiting card

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Before client approval / launch
1. Confirm all service descriptions and claims with the client.
2. Confirm both phone numbers, email and business address.
3. Confirm the exact domain and its registration/renewal price with a registrar.
4. Obtain client approval for the extracted logo and homepage design.
5. Replace or adjust any wording the client does not approve.
6. Test WhatsApp links, phone links, email links, mobile layout and all navigation.
7. Connect the domain only after the client approves and domain registration is completed in the client's name.

## Important
- No prior-project portfolio or fabricated testimonials are included.
- Academic service copy is framed as guidance and documentation support.
- The page uses Google Fonts from an external provider; if an offline or self-hosted font setup is required, adjust accordingly.
- Hosting assumptions: static website suitable for Cloudflare Pages free plan, subject to current terms and limits. No database, login, payment gateway or admin dashboard is included.

## Client-supplied business photos added
- `assets/vpic-office-front.jpg`
- `assets/vpic-services-poster.jpg`
- `assets/vpic-consultant-board.jpg`

Domain note: `vpic.com` is the client's preferred domain, but its availability and final registration/renewal price have NOT been confirmed. Verify at the chosen registrar before purchase. Register it in the client's legal name/account.
\nHomepage update: Added the client's supplied full Industrial Consultants introduction, both specialist areas, focus statement and proprietor sign-off in the Industrial Consultancy section.\n
Homepage profile update:
- Prof. P. R. Lakshminarayanan — Proprietor
- R. Sathish — Customer Relationship Manager
Please confirm the spelling and designation with the client before final launch.

Contact section update:
- Phone 1: Prof. P. R. Lakshminarayanan — Chief Consultant — +91 87543 77774
- Phone 2: R. Sathish — Customer Relationship Manager — +91 63800 78261

MULTI-PAGE VERSION
Pages created: index.html, about.html, academic.html, industrial.html, services.html, gallery.html, contact.html.
Navigation links connect all pages. Keep the entire folder and assets together.
Open index.html locally to begin testing.
Before launch, have the client verify all service descriptions, staff names/designations, phone numbers, email and address.
Domain vpic.com is not confirmed as available or registered.


GALLERY VIDEO
The Gallery page now includes the office video. The video file is assets/vpic-office-tour.mp4 and its preview image is assets/vpic-office-video-poster.jpg. The player is responsive and has built-in play, pause, seek, and volume controls.

HOW TO ADD OR REMOVE PHOTOS/VIDEOS LATER (MANUAL UPDATE)
1. Keep a backup copy of the complete website folder before editing.
2. Put new media files inside the assets folder. Use simple filenames without spaces, for example new-office-photo.jpg or new-event-video.mp4.
3. Open gallery.html in a text editor such as VS Code or Notepad.
4. To add a photo, copy one existing <figure> block and change the image filename, alt text, and caption.
5. To add a video, copy the existing <video> block and change its MP4 filename and poster filename.
6. To remove media, delete only that media's <figure> or <video> block from gallery.html. You may then delete its unused file from assets.
7. Save and test gallery.html on desktop and mobile before uploading the updated website.

IMPORTANT: This is currently a static HTML website. It does not include a private admin dashboard or automatic media upload feature. Future photo/video changes can be made by editing the files manually (or by asking the website developer to do the update). A secure self-service upload dashboard can be added later, but it requires a CMS/backend and hosting/storage configuration.

Additional gallery video added: assets/vpic-office-interior.mp4 with preview image assets/vpic-office-details-poster.jpg. This is a separate 72-second client-supplied office interior/facilities video.

Navigation highlight update:
The current page is highlighted in the top navigation (red text and underline on desktop; highlighted row on mobile). The current link also uses aria-current="page" for accessibility.

Latest update: Academic Consultancy items 3 and 4 have been interchanged. Manuscript correction is now item 03 and Project report preparation is now item 04.
