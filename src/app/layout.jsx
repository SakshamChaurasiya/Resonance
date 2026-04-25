import "@/styles/globals.css";

/**
 * Root Layout
 *
 * - Loads Google Fonts (Outfit + Space Grotesk)
 * - Sets global metadata for SEO
 * - Applies noise overlay texture
 */

export const metadata = {
  title: "Resonance — Independent Music Label",
  description:
    "Where sound meets vision. Resonance is an independent music label championing bold, genre-defying artists who shape the future of sound.",
  keywords: ["music label", "independent", "artists", "electronic", "resonance"],
  openGraph: {
    title: "Resonance — Independent Music Label",
    description: "Where sound meets vision. Discover boundary-pushing artists.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-overlay">
        {children}
      </body>
    </html>
  );
}
