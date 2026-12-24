import { homeMetadata } from "@/lib/homeMetadata";
import Home from "@/components/Home";

export const metadata = homeMetadata("en");

export default function EnglishHome() {
  return <Home locale="en" />;
}
