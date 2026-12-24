import { personalInfo } from "@/data/resume";
import { renderShareImage, shareImageSize } from "@/lib/shareImage";

export const alt = `${personalInfo.name}, ${personalInfo.title.fr}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderShareImage("fr");
}
