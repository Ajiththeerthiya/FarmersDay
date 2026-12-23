import './globals.css';

export const metadata = {
  title: "Farmers’ Day | Certificate of Appreciation",
  description: 'Create a personalized Farmers’ Day certificate for the farmer in your family.',
  icons: { icon: { url: '/farmers-day.webp', type: 'image/webp' } },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
