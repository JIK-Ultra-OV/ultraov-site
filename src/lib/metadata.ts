import type { Metadata, Viewport } from "next";

const SITE_NAME = "Ultra OV NL";

export const siteViewport: Viewport = {
  themeColor: "#0b1530",
};

export const siteMetadata: Metadata = {
  icons: {
    icon: { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    apple: "/apple-touch-icon.png",
  },
};

/** Metadata for a content page whose title is "<title> · Ultra OV NL". */
export function pageMetadata({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return { title: `${title} · ${SITE_NAME}`, description };
}
