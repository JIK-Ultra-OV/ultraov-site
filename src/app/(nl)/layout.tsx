import type { ReactNode } from "react";
import { RootShell } from "@/components/root-shell";
import { siteMetadata, siteViewport } from "@/lib/metadata";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function DutchLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="nl">{children}</RootShell>;
}
