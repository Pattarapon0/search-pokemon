import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PokemonApolloProvider } from "@/src/lib/apollo/provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Search Pokemon",
  description: "Pokemon search with Next.js and GraphQL",
  icons: {
    icon: "/pokeball.png",
    shortcut: "/pokeball.png",
    apple: "/pokeball.png",
  },
  other: {
    "view-transition": "same-origin",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <PokemonApolloProvider>{children}</PokemonApolloProvider>
      </body>
    </html>
  );
}

