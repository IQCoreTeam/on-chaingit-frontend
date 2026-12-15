import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildRouteMetadata(
  "IQ Pages",
  "On-chain web apps deployed from IQ GitHub on Solana.",
  "/pages"
);

export default function PagesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
