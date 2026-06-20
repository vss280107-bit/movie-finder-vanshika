import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { FavoritesProvider } from "@/components/FavoritesProvider";

export const metadata: Metadata = {
  title: "MovieFinder — Discover Great Films",
  description: "Browse, search, and save your favorite movies powered by TMDB",
  keywords: ["movies", "films", "TMDB", "movie discovery", "favorites"],
  openGraph: {
    title: "MovieFinder",
    description: "Discover and track your favorite movies",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-zinc-950 text-white min-h-screen font-sans">
        <FavoritesProvider>
          <Navbar />
          <main>{children}</main>
        </FavoritesProvider>
      </body>
    </html>
  );
}
