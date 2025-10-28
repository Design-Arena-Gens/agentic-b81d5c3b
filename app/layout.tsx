import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beach Volleyball Power Spike",
  description:
    "Vibrant action illustration of a teenage volleyball player spiking on a sunny beach, rendered as an interactive web scene."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
