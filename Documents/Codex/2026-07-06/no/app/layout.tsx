import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/fraunces";
import "./globals.css";
import "./portal.css";

export const metadata: Metadata = {
  title: "Legaluddy — Your legal buddy",
  description: "Find verified lawyers and get trusted legal support in Lucknow.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
