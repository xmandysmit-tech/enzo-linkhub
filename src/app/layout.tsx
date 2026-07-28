import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Enzo Knol",
  description: "Alle kanalen, projecten en links van Enzo Knol op één plek.",
  openGraph: {
    title: "Enzo Knol",
    description: "Alle kanalen, projecten en links van Enzo Knol op één plek.",
    images: ["/images/hero-enzo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-bg font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
