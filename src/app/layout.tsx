import type { Metadata } from "next";
import "./globals.css";
import localFont from 'next/font/local'

const NeogroteskPro = localFont({
  src: [
    {
      path: '../../public/fonts/NeogroteskProLight.otf',
      weight: '300',
      style: 'bold',
    },
    {
      path: '../../public/fonts/NeogroteskProRegular.otf',
      weight: '400',
      style: 'bold',
    },
    {
      path: '../../public/fonts/NeogroteskProBold.otf',
      weight: '700',
      style: 'bold',
    },
    {
      path: '../../public/fonts/NeogroteskProBlack.otf',
      weight: '900',
      style: 'bold',
    },
  ] 
})

export const metadata: Metadata = {
  title: "acon",
  description: "Access control nextjs app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${NeogroteskPro.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
 