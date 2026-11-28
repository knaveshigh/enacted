import './globals.css';

export const metadata = {
  title: 'Enacted',
  description: 'Laws that actually passed, from Congress to your city council.'
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
