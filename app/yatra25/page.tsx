import type { Metadata } from "next";
import { EDITIONS } from "@/lib/content";
import { EditionView } from "../components/edition/EditionView";

export const metadata: Metadata = {
  title: "Yathra ’25 | Inaugural Chapter, Winners & Partners · Hult Prize UCEK",
  description:
    "Explore the inaugural edition of Yathra ’25, its pioneering winners, gallery archive, and grouped ecosystem sponsors.",
};

export default function Yatra25Page() {
  return <EditionView edition={EDITIONS["25"]} />;
}
