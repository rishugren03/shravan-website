# Shravan landing page

A responsive Next.js 14 + TypeScript + Tailwind CSS landing page for Shravan, an AI medical scribe for Indian doctors.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Demo request form

By default, submitting the form opens the visitor's email app with the form details addressed to `hello@shravan.ai`. Replace that placeholder address with Shravan's real inbox.

For a production integration, set `NEXT_PUBLIC_DEMO_REQUEST_ENDPOINT` to an HTTPS endpoint that accepts a JSON POST containing `name`, `email`, `phone`, `specialty`, `clinic`, and `city`. Validate and rate-limit submissions server-side, add spam protection, and store only the lead data you need. Do not send patient health information to this endpoint.

## Before launch

- Replace `hello@shravan.ai` with a verified contact address.
- Replace `https://shravan.example` in `app/layout.tsx` with the production domain.
- Verify the exact language support and remove languages that are not validated in the product.
- Replace the illustrative product mockup with genuine Shravan screenshots when available.
- Confirm data handling, retention, consent and security practices, then publish reviewed privacy and terms pages.
- Connect the demo form to a secure backend/CRM and test it end-to-end.
- Add a real favicon, logo assets and social preview image.
- Run `npm run build` before deployment.

## Notes

The product interface previews use fictional sample content and do not contain patient data. The workflow previews are visual recreations of the web app’s recording, note review and prescription screens; they are not connected to the app. This landing page does not record audio or perform transcription.
