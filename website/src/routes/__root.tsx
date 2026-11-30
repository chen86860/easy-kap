import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { type ReactNode, useEffect } from "react";

import { startAnalyticsWhenIdle } from "@/lib/analytics";
import styles from "@/styles.css?url";

const siteURL = "https://easy-kap.emmmm.dev/";
const ogImage = `${siteURL}og.png`;
const shareTitle = "Easy Kap · Record any part of your Mac. Share it in seconds.";

// The publisher @id is the organization defined on tools.emmmm.dev; emitting the same @id joins the two.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteURL}#website`,
      url: siteURL,
      name: "Easy Kap",
      inLanguage: "en",
      publisher: { "@type": "Organization", "@id": "https://tools.emmmm.dev/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteURL}#software`,
      name: "Easy Kap",
      description:
        "A free, open source screen recorder for macOS that records any area, window or screen and exports GIF, MP4, HEVC or APNG.",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "macOS 15 or later",
      url: siteURL,
      downloadUrl: "https://github.com/chen86860/easy-kap/releases/latest/download/EasyKap.dmg",
      image: ogImage,
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      sameAs: ["https://github.com/chen86860/easy-kap"],
      publisher: { "@type": "Organization", "@id": "https://tools.emmmm.dev/#organization" },
    },
  ],
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0, viewport-fit=cover" },
      { title: "Easy Kap · Free Screen Recorder for Mac with GIF & MP4 Export" },
      {
        name: "description",
        content:
          "Easy Kap is a free, open source screen recorder for macOS. Record any area, window or screen with system audio and microphone, trim it, and export GIF, MP4, HEVC or APNG.",
      },
      { name: "theme-color", content: "#f4f4f5" },
      { name: "referrer", content: "origin" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Easy Kap" },
      { property: "og:url", content: siteURL },
      { property: "og:title", content: shareTitle },
      {
        property: "og:description",
        content: "A free, native screen recorder for macOS. Record an area, a window or a screen, trim it, and export GIF, MP4, HEVC or APNG.",
      },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Easy Kap recording a selected area of a Mac desktop" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: shareTitle },
      { name: "twitter:description", content: "A free, native screen recorder for macOS with GIF, MP4, HEVC and APNG export." },
      { name: "twitter:image", content: ogImage },
    ],
    links: [
      { rel: "canonical", href: siteURL },
      { rel: "icon", type: "image/png", href: "/icon.png" },
      { rel: "apple-touch-icon", href: "/icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap",
      },
      { rel: "stylesheet", href: styles },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  shellComponent: RootDocument,
  component: Root,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Root() {
  useEffect(startAnalyticsWhenIdle, []);
  return (
    // Follows the visitor's Reduce Motion setting for every animation on the site.
    <MotionConfig reducedMotion="user">
      <Outlet />
    </MotionConfig>
  );
}
