export const metadata = {
  title: 'DeafTransit Alert',
  description: 'Visual alerts and vibration patterns for deaf commuters to receive real-time transit updates.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}