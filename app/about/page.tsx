import type { Metadata } from "next";
import { AboutView } from "@/components/views/AboutView";

export const metadata: Metadata = {
  title: "About",
  description:
    "Senior UI/UX Designer & Interaction and Experience Designer with 13+ years of experience. Currently at Twilio & PGD Publicis.",
};

export default function AboutPage() {
  return <AboutView />;
}
