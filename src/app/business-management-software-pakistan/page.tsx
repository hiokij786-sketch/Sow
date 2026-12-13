import { permanentRedirect } from "next/navigation";

// Keep the historic URL working while removing the country-specific SEO page.
export default function LegacyRegionalPageRedirect(): never {
  permanentRedirect("/");
}
