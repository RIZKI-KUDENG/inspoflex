import type { Metadata } from "next";
import { Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-space-grotesk" 
});
const syne = Syne({ 
  subsets: ["latin"], 
  variable: "--font-syne" 
});


export const metadata: Metadata = {
  title: "Inspoflex",
  description: "A creative tech studio crafting bold digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${syne.variable} antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
