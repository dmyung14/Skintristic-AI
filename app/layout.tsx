import type { Metadata } from "next";
import { roobert } from "./fonts";
import "./globals.css";
import Header from './components/header'
import StoreProvider from '../redux/StoreProvider'

export const metadata: Metadata = {
  title: "Skintristic",
  description: "Get tailorized skin recommendations",
  icons: { icon: "data:," }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roobert.variable} h-full antialiased text-[#1A1B1C]`}
    >
      <body className="h-full overflow-hidden">
        <StoreProvider>
          <Header />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
