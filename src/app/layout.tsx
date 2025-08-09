import type { Metadata } from "next";
import "./globals.css";

import logo from "../../public/logos/logo.svg";

export const metadata: Metadata = {
  title: "TestTask",
  description: "TestTask for position",
  icons: {
    icon: logo.src,
  },
  openGraph: {
    title: "TestTask ready task",
    description: "TestTask for my new job",
    images: [logo.src],
    type: "article",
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
