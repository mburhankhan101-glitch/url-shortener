import './globals.css';

export const metadata = {
  title: 'URL Shortener',
  description: 'Paste a long link, get a short one.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
