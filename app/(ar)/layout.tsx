import "../globals.css";
import RootDocument from "@/components/RootDocument";
import { buildMetadata, viewport } from "@/lib/i18n/metadata";

export const metadata = buildMetadata("ar");
export { viewport };

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="ar">{children}</RootDocument>;
}
