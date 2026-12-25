import "./globals.css";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif"
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script"
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

const title = "Gafrujama & Sanjeeda — Nikah Invitation";
const description =
  "Assalamu Alaikum. You are cordially invited to the Nikah of Gafrujama and Sanjeeda. Wednesday, 24 March 2027 at 7:00 PM, Function Garden, Ramnagar, Bihar.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Gafrujama & Sanjeeda Wedding",
  authors: [{ name: "Gafrujama & Sanjeeda" }],
  keywords: [
    "wedding invitation",
    "Gafrujama",
    "Sanjeeda",
    "Bihar",
    "Function Garden Ramnagar",
    "24 March 2027"
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }]
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Gafrujama & Sanjeeda Wedding",
    title,
    description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Open invitation — Gafrujama & Sanjeeda, 24 March 2027"
      },
      {
        url: "/share-cover.jpg",
        width: 864,
        height: 1152,
        alt: "Wedding invitation cover for Gafrujama and Sanjeeda"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"]
  },
  appleWebApp: {
    capable: true,
    title: "Wedding Invite",
    statusBarStyle: "black-translucent"
  },
  formatDetection: {
    telephone: false
  },
  other: {
    "apple-mobile-web-app-capable": "yes" // Next only emits the unprefixed name; older iPhones need this one
  }
};

export const viewport = {
  themeColor: "#a9745f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
