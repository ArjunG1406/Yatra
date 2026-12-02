import type { Metadata } from "next";
import { EDITIONS } from "@/lib/content";
import { EditionView } from "../components/edition/EditionView";

export const metadata: Metadata = {
  title: "Yathra ’26 | Flashbacks, Winners & Partners · Hult Prize UCEK",
  description:
    "Relive the venture pitches, champions, gallery moments, and ecosystem partners of Yathra ’26 at Travancore Hall, Technopark.",
};

export default function Yatra26Page() {
  return <EditionView edition={EDITIONS["26"]} />;
}
