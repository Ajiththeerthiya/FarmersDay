# Farmers’ Day

Students scan the school’s QR code, upload a farmer’s photo, and enter the farmer’s name, village, student’s name, and grade. Submitting the form starts a PDF download. The page also offers a second download link after submission. All photos and form details are processed in the browser.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use Node.js 20.9 or later.

## Deploy and print the QR code

1. Import the project’s Git repository into Vercel and deploy with the Next.js preset. The app requires no environment variables or database.
2. Open your public production domain and select **Get QR code**. Select **Download QR** to save a PNG for the school notice or poster. The QR encodes the homepage URL of the domain you opened.
3. Scan the printed QR with a phone and submit a sample form before distributing it. Use the production domain, since a QR made from localhost or a protected preview URL may be inaccessible to students.

## Illustration

The built-in ImageGen tool created [the hero illustration](public/farmers-day.webp) using this prompt.

> Use case: illustration-story. Create a wide landscape image for a school Farmers’ Day website. An editorial hand-printed gouache and linocut illustration with delicate paper grain. At right-center, a smiling older Indian farmer with a cream cotton turban and white shirt, dark green vest, holding a large bundle of golden wheat. Wheat crops in foreground, rolling patterned green fields and a small banyan tree in the distance, muted warm yellow sun above, pale sage sky. Restrained palette of dark forest green, sage, golden ochre and warm cream. Big elegant simple shapes, beautiful hand-carved textures, welcoming and timeless. Bleed to all edges in a wide 3:2 composition. No letters, no words, no border. The farmer remains legible when cropped a little top and bottom.
