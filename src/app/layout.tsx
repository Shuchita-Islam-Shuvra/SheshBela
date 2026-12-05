import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--font-display-src", subsets: ["latin"] });
const bengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SheshBela · Plan the bake. Price the leftovers. Rescue the rest.",
  description:
    "SheshBela helps Bangladeshi bakeries, sweet shops and supermarket fresh sections cut perishable food waste (SDG 12.3). Round 1 static mockup for Aethermind 2026.",
  applicationName: "SheshBela",
  manifest: "/manifest.webmanifest",
  metadataBase: new URL("https://sheshbela.vercel.app"),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: { capable: true, title: "SheshBela", statusBarStyle: "default" },
  // Link preview when the URL is shared on Messenger, WhatsApp, Facebook or LinkedIn.
  openGraph: {
    type: "website",
    url: "/",
    siteName: "SheshBela",
    title: "SheshBela · Plan the bake. Price the leftovers. Rescue the rest.",
    description:
      "A phone-first, Bangla-first AI assistant that helps Bangladeshi bakeries and sweet shops cut perishable food waste (SDG 12.3). Try the 3-minute guided demo.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "SheshBela: Plan the bake. Price the leftovers. Rescue the rest." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SheshBela · Plan the bake. Price the leftovers. Rescue the rest.",
    description: "Bangla-first AI that cuts bakery food waste in Bangladesh (SDG 12.3).",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f6f4c",
  // Lets the bottom tab bar sit clear of the iPhone home indicator
  // (see the safe-area padding in DemoShell and globals.css).
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the script below (and the language toggle) set
    // attributes on <html> in the browser; it covers this element only.
    <html lang="en" className={`${inter.variable} ${bengali.variable} ${display.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/*
          Runs before the first paint. Skips the landing intro if it has already
          played in this tab (see src/components/Intro.tsx) or the visitor prefers
          reduced motion, and applies the saved dark theme (see "Dark mode" in
          globals.css). Browser-only UI state: nothing
          is sent anywhere.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(sessionStorage.getItem("sheshbela-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-intro","off")}catch(e){}try{if(localStorage.getItem("sheshbela-theme")==="dark")document.documentElement.setAttribute("data-demo-theme","dark")}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
