import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shahanawaz Khan | Senior Technical Artist",
  description:
    "Senior Technical Artist portfolio for Unity, URP/HDRP, XR, WebGL, WebAR, mobile optimization, shaders, lighting, asset pipelines, and technical art production support.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Shahanawaz Khan | Senior Technical Artist",
    description:
      "Clean technical art portfolio focused on Unity production, XR, WebGL, WebAR, mobile performance, materials, lighting, and pipeline standards.",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Shahanawaz Khan Senior Technical Artist portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shahanawaz Khan | Senior Technical Artist",
    description:
      "Unity technical artist focused on XR, WebGL, mobile optimization, shaders, lighting, and production pipelines.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
