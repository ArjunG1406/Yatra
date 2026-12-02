import type { Metadata } from "next";
import { PartnersView } from "../components/partners/PartnersView";

export const metadata: Metadata = {
  title: "What You Get by Sponsoring Yathra | Partner Benefits",
  description:
    "Discover the digital reach, email campaigns, on-stage branding, on-ground presence, and media coverage of sponsoring Yathra ’27.",
};

export default function PartnersPage() {
  return <PartnersView />;
}
