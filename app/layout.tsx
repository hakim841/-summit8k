import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Summit8K — The World Above 8000m",
    template: "%s — Summit8K",
  },
  description:
    "Explore the fourteen highest mountains on Earth. Discover the peaks, history, routes and stories behind the world's 8000ers.",
  keywords: [
    "Summit8K",
    "8000ers",
    "eight thousanders",
    "Everest",
    "K2",
    "Himalaya",
    "Karakoram",
    "mountaineering",
    "alpinism",
  ],
  authors: [
    {
      name: "Summit8K",
    },
  ],
  creator: "Summit8K",
  applicationName: "Summit8K",
  metadataBase: new URL("https://summit8k.vercel.app"),
  openGraph: {
    title: "Summit8K — The World Above 8000m",
    description:
      "Explore the fourteen highest mountains on Earth.",
    type: "website",
    siteName: "Summit8K",
  },
  twitter: {
    card: "summary_large_image",
    title: "Summit8K — The World Above 8000m",
    description:
      "Explore the fourteen highest mountains on Earth.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}