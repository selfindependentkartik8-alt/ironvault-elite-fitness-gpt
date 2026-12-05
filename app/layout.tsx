import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IronVault Elite Fitness | Built Not Born",
  description:
    "Explore the IronVault Elite Fitness portfolio concept — strength training, personal coaching, functional fitness and more in Shimla.",
  applicationName: "IronVault Elite Fitness",
  robots: {
    index: false,
    follow: false,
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