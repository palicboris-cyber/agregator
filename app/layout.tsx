// app/layout.tsx

import '../styles/globals.css';

export const metadata = {
  title: 'Agregator vesti',
  description: 'Moderna aplikacija za vesti',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sr">
      <body className="bg-gray-50 text-gray-900 font-sans min-h-screen">
        <main className="max-w-7xl mx-auto px-6 py-6">{children}</main>
      </body>
    </html>
  );
}
