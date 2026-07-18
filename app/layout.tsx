import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const title = "La Santa Café e Bistrô — demonstração visual";
  const description = "Uma proposta de experiência digital para a La Santa Café e Bistrô, criada pela Mediatrix Tech.";

  return {
    title,
    description,
    icons: {
      icon: "/images/la-santa/logo-la-santa-cafe-bistro.png",
      shortcut: "/images/la-santa/logo-la-santa-cafe-bistro.png",
    },
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1200, height: 630, alt: "La Santa Café e Bistrô — demonstração visual" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
