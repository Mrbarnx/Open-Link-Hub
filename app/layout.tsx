import type { Metadata } from "next";
import { getPublicSiteUrl } from "../lib/runtime-env";
import { getSiteSettings } from "../lib/site-settings";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const barnx = settings.githubUrl.replace(/\/$/, "").toLowerCase() === "https://github.com/mrbarnx";
  const siteUrl = barnx ? "https://links.barnx.xyz/" : getPublicSiteUrl();
  const brand = barnx ? settings.displayName : "Open Link Hub";
  const title = barnx ? `${brand} · ${settings.headline}` : "Open Link Hub — Links, Work & Products";
  const description = barnx ? settings.intro : "A customizable link-in-bio, portfolio, CV and product showcase.";
  const images = barnx && settings.profileImageUrl ? [new URL(settings.profileImageUrl, siteUrl).href] : undefined;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${brand}` },
    description,
    applicationName: brand,
    alternates: { canonical: "/" },
    keywords: ["link in bio", "portfolio", "digital products", "creator links", "resume"],
    openGraph: { type: "website", url: siteUrl, siteName: brand, title, description, images },
    twitter: { card: "summary", title, description, images },
    icons: { icon: settings.faviconUrl, shortcut: settings.faviconUrl, apple: settings.faviconUrl },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="en">
      <head>
        <link rel="icon" href={settings.faviconUrl} />
        <link rel="shortcut icon" href={settings.faviconUrl} />
        <link rel="apple-touch-icon" href={settings.faviconUrl} />
      </head>
      <body>{children}</body>
    </html>
  );
}
