import { renderOgImage } from "@/lib/og";

export const alt = "عبدالرحمن حامد — مصمم ومطور مواقع";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage();
}
