import localFont from "next/font/local";
import "./globals.css";
import { Metadata, Viewport } from "next";
import Script from "next/script";

const display = localFont({
  src: [
    {
      path: "../../assets/fonts/bricolage-grotesque-latin.woff2",
      weight: "500 700",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: false,
});

const body = localFont({
  src: [
    {
      path: "../../assets/fonts/literata-latin.woff2",
      weight: "400 600",
      style: "normal",
    },
    {
      path: "../../assets/fonts/literata-italic-latin.woff2",
      weight: "400 600",
      style: "italic",
    },
  ],
  variable: "--font-body",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  icons: ["/favicon.ico"],
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="w-full min-h-screen overflow-x-hidden">
        <Script
          src="https://analytics.bhaveshp.dev/script.js"
          data-website-id="b342d5fa-f525-4014-a97e-b2a1978f55d0"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
