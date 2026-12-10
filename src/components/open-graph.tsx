const DESCRIPTION = "Jouw reis. Het OV in detail.";
const IMAGE = "https://www.ultraov.nl/assets/img/app-icon-256.png";

/**
 * Rendered as plain <meta> tags (React hoists them into <head>) instead of through the
 * Metadata API's `openGraph`: Next derives twitter:* tags from that and cannot be told
 * not to, which would change how links to the site preview on X.
 * The description is the Dutch tagline on every page, English ones included.
 */
export function OpenGraph({ title }: { title: string }) {
  return (
    <>
      <meta property="og:title" content={title} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={IMAGE} />
    </>
  );
}
