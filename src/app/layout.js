import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();
const defaultTitle = "Melbourne Towing | Towing & Transport";
const defaultDescription =
  "Melbourne Towing provides vehicle towing and transport information, services, and quote requests across Melbourne.";

export const metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: defaultTitle,
    template: "%s | Melbourne Towing",
  },
  description: defaultDescription,
  openGraph: {
    type: "website",
    locale: "en_AU",
    title: defaultTitle,
    description: defaultDescription,
    siteName: "Melbourne Towing",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
    >
      <body className="flex min-h-full min-w-0 flex-col overflow-x-clip bg-white text-foreground">
        <ScrollToTop />
        <div className="shrink-0">
          <Header />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </body>
    </html>
  );
}