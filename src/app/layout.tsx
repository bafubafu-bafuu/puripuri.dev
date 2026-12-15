import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://puripuri.dev"),
  title: "ぷりぷりのウェブサイト",
  description: "ぷりぷりのウェブサイト。DONUTSで「ミクチャ」のWeb・サーバー開発をしています。",
  openGraph: {
    url: "https://puripuri.dev",
    siteName: "ぷりぷり",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary",
    creator: "@bafubafu_bafuu",
  },
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: "ぷりぷりのウェブサイト RSS" }],
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${inter.variable} ${notoSansJp.variable}`}>
      <body>{children}</body>
    </html>
  );
}
