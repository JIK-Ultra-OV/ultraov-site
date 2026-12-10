import type { ReactNode } from "react";
import { RootShell } from "@/components/root-shell";
import { siteMetadata, siteViewport } from "@/lib/metadata";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
