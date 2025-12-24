import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "iBuildThis",
  description: "iBuildThis is a platform to showcase projects built by developers ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${inter.className} antialiased`}
      >
        <header>iBuildThis</header>
        {children}
        <footer>iBuildThis Inc. All rights reserved.</footer>
      </body>
    </html>
  );
}
