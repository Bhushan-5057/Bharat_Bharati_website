import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import RootClient from "./RootClient";
import { ToastProvider } from "./ui/toast/ToastProvider";
import LayoutWrapper from "./components/LayoutWrapper";
import ScrollToTop from "./ui/ScrollToTop/ScrollToTop";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "भारत भारती ट्रस्ट | राष्ट्रीय एकात्मता को समर्पित",
  description: "Bharat Bharati Trust",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <meta name="grammarly" content="false" />
      </head>
      <body
        suppressHydrationWarning={true}
        className={`${outfit.variable} antialiased overflow-x-hidden bg-cream text-ink`}
      >
        <RootClient>
          <Providers>
            <ToastProvider>
              <LayoutWrapper>{children}</LayoutWrapper>
              <ScrollToTop />
            </ToastProvider>
          </Providers>
        </RootClient>
      </body>
    </html>
  );
}
