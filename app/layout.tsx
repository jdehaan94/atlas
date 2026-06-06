import type { Metadata } from "next";
import { Bai_Jamjuree } from "next/font/google";
import { Header } from "./components/header/Header";


import "./globals.css";

const baiJamjuree = Bai_Jamjuree({
  subsets: ["latin"],
  weight: ["200", "400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Atlas",
  description: "Country explorer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={baiJamjuree.className}>
      <body>
        <Header />
        <div className="pageWrapper">
          {children}
        </div>
      </body>
    </html>
  );
}
