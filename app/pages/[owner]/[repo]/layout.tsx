import type { Metadata } from "next";
import { buildRouteMetadata, decodeSegment, shortIdent } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ owner: string; repo: string }>;
}): Promise<Metadata> {
  const { owner, repo } = await params;
  const ownerDecoded = decodeSegment(owner);
  const repoName = decodeSegment(repo);
  const ownerLabel = shortIdent(ownerDecoded);
  const title = `${repoName} (IQ Pages)`;
  const description = ownerLabel
    ? `On-chain IQ Pages deployment for ${repoName} by ${ownerLabel}.`
    : `On-chain IQ Pages deployment for ${repoName}.`;
  return buildRouteMetadata(
    title,
    description,
    `/pages/${encodeURIComponent(ownerDecoded)}/${encodeURIComponent(repoName)}`
  );
}

export default function PagesRepoLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
