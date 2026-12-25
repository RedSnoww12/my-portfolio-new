import { gameMetadata } from "@/lib/metadata";
import Game from "@/components/Game";

export const metadata = gameMetadata("en");

export default function EnglishGame() {
  return <Game locale="en" />;
}
