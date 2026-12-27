import { SITE } from "@/lib/site";

// The booking contact already published on /events-and-workshops. SITE.email is not
// used because homehouse.org.uk has no MX records, so mail to it can't arrive.
const CONTACT_EMAIL = "amandahummingbird@gmail.com";

/** Self-contained holding page: no scripts, fonts or images from the main site. */
export const OFFLINE_HTML = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Temporarily offline | ${SITE.name}</title>
<style>
  body { margin: 0; min-height: 100svh; display: grid; place-items: center; background: #f6f1e7; color: #2f2a24; font-family: Georgia, "Times New Roman", serif; }
  main { max-width: 34rem; padding: 3rem 1.5rem; text-align: center; }
  .name { margin: 0 0 2rem; font: 0.75rem/1.5 system-ui, sans-serif; letter-spacing: 0.25em; text-transform: uppercase; color: #6b5f50; }
  h1 { margin: 0; font-size: clamp(2rem, 7vw, 3rem); font-weight: 400; line-height: 1.15; }
  p { margin: 1.5rem 0 0; font-size: 1.125rem; line-height: 1.65; }
  a { color: inherit; text-underline-offset: 0.2em; }
</style>
</head>
<body>
<main>
  <p class="name">${SITE.name}</p>
  <h1>Our website is temporarily offline</h1>
  <p>For bookings and enquiries, please contact<br><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a><br><a href="tel:+447760885562">07760 885562</a></p>
</main>
</body>
</html>`;
