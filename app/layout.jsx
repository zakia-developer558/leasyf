import './globals.css';

export const metadata = {
  title: 'Leasy – Wynajmij zamiast kupować | Nowoczesna platforma',
  description:
    'Leasy to nowoczesna aplikacja do wynajmu rzeczy. Oszczędzaj, zarabiaj, nie kupuj niepotrzebnie. Dołącz do nowej ery wynajmu.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <head />
      <body>
        {/* Możesz dodać tu <Header /> */}
        {children}
        {/* <Footer /> */}
      </body>
    </html>
  );
}
