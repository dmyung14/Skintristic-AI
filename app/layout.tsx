import type { Metadata } from "next";
import { roobert } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skintristic",
  description: "Get tailorized skin recommendations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roobert.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
