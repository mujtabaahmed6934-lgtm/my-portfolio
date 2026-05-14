import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mujtaba Ahmad - AI Engineer Portfolio',
  description: 'Premium AI Engineer Portfolio - Machine Learning Enthusiast, AI Developer, Freelance Web Developer',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75" fill="%2300d4ff" font-weight="bold">M</text></svg>',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#00d4ff" />
        <meta name="color-scheme" content="dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-gradient-to-br from-dark via-dark-secondary to-[#0f1b4e] text-gray-100">
        {children}
      </body>
    </html>
  );
}
