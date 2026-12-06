# QAOO Business Websites — setup notes

This is a lightweight, static marketing website for QAOO's website design and launch service. It is separate from the LibreChat-based AI application already in this repository.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive visual design
- `script.js` — mobile navigation, EN/AR/AM language switch, and enquiry form behaviour
- `favicon.svg` — QAOO site icon

## Before publishing
1. Review the package prices and included work. The displayed prices are indicative starting prices, not a binding quote.
2. The contact email is configured as `alarmedali996@gmail.com` in the page and in `script.js`. The form opens the visitor's email app using `mailto:`; it does not send or store submissions on a server. Visitors need an email app configured to send the enquiry.
3. If you prefer a hosted form provider, connect it and update the form handler before accepting enquiries.
4. Replace or approve every piece of copy, especially the service scope, turnaround expectations, and pricing.
5. Keep the portfolio concepts labelled as samples until you have permission to show real client work.
6. Add your own domain and configure hosting separately. Domain and hosting charges are not included in the package prices.
7. Test the page on a phone and desktop, and test each language including Arabic right-to-left layout.

## GitHub Pages
The site files are in the repository root. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select the `qaoo-business-websites` branch and `/(root)`, then save. Publishing is intentionally left for the repository owner.

GitHub Pages publishes the repository contents publicly. Review the branch for private data before enabling it.

## Important
This website is a static front end. It does not include user accounts, online payments, a database, a CRM, or a working server-side contact form. Do not advertise those features until they are separately implemented and tested.
