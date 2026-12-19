import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const basePath = process.env.BASE_PATH ?? "/iOS-Homeschooling-Website";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website", url: site.url, images: [{ url: "/og.png", width: 1200, height: 630, alt: "Learnook on iPhone, planning a homeschool week" }] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og.png"] },
  other: { "apple-itunes-app": `app-id=${site.appStoreId}` },
  icons: {
    icon: { url: `${basePath}/favicon.ico?v=3`, sizes: "16x16 32x32 64x64", type: "image/x-icon" },
    apple: `${basePath}/learnook.png`,
  },
};
export const viewport: Viewport = { themeColor: "#FAFAF8", colorScheme: "light", width: "device-width", initialScale: 1 };

const ld = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Learnook",
  operatingSystem: "iOS",
  applicationCategory: "EducationalApplication",
  description: site.description,
  downloadUrl: site.appStoreUrl,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
