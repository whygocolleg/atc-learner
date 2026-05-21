import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATC Learner | Precision Aviation Training",
  description: "Next-Gen Simulation Engine for Air Traffic Control",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body-md text-on-surface bg-background selection:bg-secondary/30">
        {children}
      </body>
    </html>
  );
}
