import type { Metadata } from "next";
import { WorkIndexView } from "@/components/views/WorkIndexView";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies in design systems, information architecture and product UI by Ivan Sierra.",
};

export default function WorkIndexPage() {
  return <WorkIndexView />;
}
