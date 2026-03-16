import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PitchPrfct — The Fastest Way to Close Deals with SMS",
  description: "Launch SMS campaigns in days, not months. Automate outreach, stay compliant, and convert more leads at the lowest SMS rates.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
