import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://git.iqlabs.dev";
export const SITE_NAME = "IQ GitHub";
export const SITE_TITLE = "IQ GitHub | On-Chain Git on Solana";
export const SITE_DESCRIPTION =
  "On-chain Git repositories and IQ Pages hosted directly on Solana by IQ Labs.";

export function decodeSegment(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function shortIdent(ident: string): string {
  const clean = ident.trim();
  if (!clean || clean.includes(".") || clean.length <= 16) return clean;
  return `${clean.slice(0, 4)}...${clean.slice(-4)}`;
}

export function buildRouteMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
