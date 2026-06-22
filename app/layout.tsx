import './globals.css';
import { Playfair_Display, DM_Sans } from 'next/font/google';

const headingFont = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700', '800', '900']
});

const bodyFont = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '700']
});

export const metadata = {
  title: "Ray's Stitches | Modern African Elegance & Bespoke Tailoring",
  description: "Abuja's premier fashion house crafting traditional senator sets, luxury agbada designs, and immaculate native wears for the modern gentleman.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${headingFont.variable} ${bodyFont.variable} font-sans bg-[#0F0F10] text-[#FAF9F6] antialiased`}>
        {children}
      </body>
    </html>
  );
}