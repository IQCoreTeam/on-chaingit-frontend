import type { Metadata } from "next";
import { buildRouteMetadata, decodeSegment, shortIdent } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ wallet: string }>;
}): Promise<Metadata> {
  const { wallet } = await params;
  const ident = decodeSegment(wallet);
  const label = shortIdent(ident) || "Profile";
  return buildRouteMetadata(
    label,
    `On-chain Git repositories for ${label} on IQ GitHub.`,
    `/${encodeURIComponent(ident)}`
  );
}

export default function WalletLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
