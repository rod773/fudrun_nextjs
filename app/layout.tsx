import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FUD RUN",
  description:
    "Run through Crypto Twitter. Dodge the FUD, stack BTC or ETH and survive the market cycle or chase your Endless record.",
  openGraph: {
    type: "website",
    title: "FUD RUN",
    description: "Dodge the FUD. Keep the faith. Play today's course and post your PnL.",
    url: "https://fudrun.vercel.app/",
    images: [
      {
        url: "https://fudrun.vercel.app/play.jpg",
        width: 1200,
        height: 630,
        alt: "FUD RUN",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://fudrun.vercel.app/play.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body data-scene="menu" suppressHydrationWarning>{children}</body>
    </html>
  );
}
