import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paste Bin",
  description: "A simple Paste-bin like web application where users can create text pastes and share them using a short link.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
