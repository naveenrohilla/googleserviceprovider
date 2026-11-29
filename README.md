# GoogleServiceProvider.in website

A responsive, single-page business website built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page structure and content
- `style.css` — responsive styling, 3D-inspired hero, cards, light/dark themes
- `script.js` — theme toggle, mobile navigation and enquiry actions

## Run locally
Open `index.html` in a modern browser. An internet connection is needed for Google Fonts and the remote Unsplash photo.

## Publish with GitHub Pages
1. Upload the contents of this folder to the root of your GitHub repository.
2. Ensure `index.html` is in the repository root.
3. Open repository **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Connect your custom domain under the same Pages settings when ready.

## Enquiry configuration
The WhatsApp number and email address are set in `script.js`:
- WhatsApp: `919992265464` (country code +91, without + or spaces)
- Email: `naveenrohilla2016@gmail.com`

The form validates required fields and opens WhatsApp with a prefilled message or the visitor's default email app with a prefilled email. The visitor must press Send in WhatsApp/email to actually submit it. For server-side form storage or automatic email delivery, connect a form backend such as Formspree or your own API.

## Brand note
This website is for an independent service provider. It does not imply official affiliation with or endorsement by Google LLC. Only list services you actually offer and are qualified to provide.
