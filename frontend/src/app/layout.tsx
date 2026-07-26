import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI cofounder — make something people actually want",
  description: "Over 70,000 founders research and build their product with their AI cofounder. Make something people actually want today.",
  keywords: ["aicofounder", "ai cofounder", "ai co-founder", "brainstorm ideas", "idea validation", "market research", "plan product"],
  authors: [{ name: "aicofounder.com" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>💡</text></svg>" />
      </head>
      <body className="min-h-full flex flex-col antialiased selection:bg-copper-500/30 selection:text-charcoal-500">
        {children}
      </body>
    </html>
  );
}
