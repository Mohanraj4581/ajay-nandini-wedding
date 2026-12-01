# Ajay & Nandini — Wedding Invitation

A responsive bilingual Tamil/English wedding invitation built with React + TypeScript + Vite.

## Included
- Animated invitation opening screen
- Tamil and English language URLs (`?lang=ta` and `?lang=en`)
- Couple photos supplied for this project
- Live countdown to 20 January 2027, 6:30 AM IST
- Reception and Muhurtham details
- Venue directions and a QR code encoding the supplied Google Maps link
- WhatsApp RSVP and family contact
- YouTube embedded player with play/pause and mute controls
- Responsive mobile-first layout

## Run locally
1. Install Node.js 20 or newer.
2. Extract this folder.
3. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for hosting
```bash
npm run build
```
Upload the generated `dist` folder to Netlify, or connect this repository to Netlify for automatic deployments.

## Language URLs
- English: `/?lang=en`
- Tamil: `/?lang=ta`

The language switcher updates the URL automatically.

## Before publishing
- Verify the venue address and Google Maps link. The QR code currently encodes the exact short link supplied.
- Confirm that the WhatsApp number is correct. The website formats it as India country code +91.
- The music player embeds the supplied YouTube video using the official YouTube player. Playback requires a guest tap; YouTube availability and embedding permissions are controlled by the video owner.
- Replace the supplied family invitation wording if you want a different version.
- Check the Tamil text with family members for preferred regional wording/pronunciation before sharing widely.
- Set the final deployed URL and test its WhatsApp preview. Social preview images may need absolute URL metadata once the site is deployed.

## Deploy to Netlify
1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy. Netlify will provide a free `*.netlify.app` URL.
