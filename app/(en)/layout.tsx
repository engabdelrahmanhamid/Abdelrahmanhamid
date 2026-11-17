import "../globals.css";
import RootDocument from "@/components/RootDocument";
import { buildMetadata, viewport } from "@/lib/i18n/metadata";

export const metadata = buildMetadata("en");
export { viewport };

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
