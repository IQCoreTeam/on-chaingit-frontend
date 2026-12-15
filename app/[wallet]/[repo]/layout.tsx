import type { Metadata } from "next";
import { buildRouteMetadata, decodeSegment, shortIdent } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ wallet: string; repo: string }>;
}): Promise<Metadata> {
  const { wallet, repo } = await params;
  const owner = decodeSegment(wallet);
  const repoName = decodeSegment(repo);
  const ownerLabel = shortIdent(owner);
  const title = ownerLabel ? `${repoName} by ${ownerLabel}` : repoName;
  const description = ownerLabel
    ? `On-chain Git repository ${repoName} by ${ownerLabel} on IQ GitHub.`
    : `On-chain Git repository ${repoName} on IQ GitHub.`;
  return buildRouteMetadata(
    title,
    description,
    `/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}`
  );
}

export default function RepoLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
