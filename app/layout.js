import "./globals.css";
import { Providers } from "./providers";
import { BackToTop } from "@/components/BackToTop";

export const metadata = {
  metadataBase: new URL("https://capitalnews.example"),
  title: {
    default: "Capital News | کیپیٹل نیوز — سچ کی آواز",
    template: "%s | Capital News",
  },
  description:
    "Capital News — Pakistani Urdu news portal. Latest updates on Pakistan, sports, business, and more. کیپیٹل نیوز، سچ کی آواز۔",
  openGraph: {
    type: "website",
    locale: "ur_PK",
    siteName: "Capital News",
    title: "Capital News | کیپیٹل نیوز",
    description: "سچ کی آواز — Latest Urdu news from Pakistan and the world.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Capital News",
    description: "کیپیٹل نیوز — Voice of Truth",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ur" dir="rtl" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <Providers>
          {children}
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
