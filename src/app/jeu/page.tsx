import { gameMetadata } from "@/lib/metadata";
import Game from "@/components/Game";

export const metadata = gameMetadata("fr");

export default function FrenchGame() {
  return <Game locale="fr" />;
}
