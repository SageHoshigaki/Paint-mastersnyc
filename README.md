# PaintMastersNY

Open dist/index.html directly in a browser for the offline preview. The source project uses React, Vite, Tailwind CSS, GSAP and Framer Motion.

## Development

Use Node 22.18 or later. Run `npm ci` and `npm run dev`. Run `npm run build` to regenerate the standalone dist/index.html file.

## Before launch

Confirm the recipient in src/Local.jsx (currently mrusso648@yahoo.com). The form prepares a mailto draft. Visitors must send it in an email client. No requests are stored or sent by a server.

Confirm service descriptions, New York coverage and free estimate availability. All scenes are AI-generated inspiration. The color names are illustrative.

## Page links

The eight pages use hash routing so the offline preview also works without server rewrites. Append #/home, #/residential, #/commercial, #/gallery, #/finishes, #/process, #/estimate or #/contact to the preview URL. The gallery is in src/Gallery.jsx and the page descriptions are in src/Pages.jsx. Checklist selections last until the visitor leaves the process page.

The homepage and service presentations use src/Showcase.jsx. The walkthrough form collects a preferred date and time for an email request. It has no calendar integration and reserves no appointment.

The service features are in src/Stories.jsx. The guided estimate in src/Estimate.jsx changes its questions based on the selected services. Saved gallery looks and form progress are held in memory until a refresh or tab close. Reference names appear in the email. Image files are not attached automatically.

## Brand

The header and footer use src/Logo.jsx to display the original badge from the supplied business card through an SVG clipping path. The standalone file embeds the full card image. If a standalone logo becomes available, replace the clipped SVG with that asset. The primary colors are navy #06152e, red #c81827 and white #ffffff.
