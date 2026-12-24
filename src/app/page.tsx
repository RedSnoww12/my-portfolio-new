import { homeMetadata } from "@/lib/homeMetadata";
import Home from "@/components/Home";

export const metadata = homeMetadata("fr");

export default function FrenchHome() {
  return <Home locale="fr" />;
}
