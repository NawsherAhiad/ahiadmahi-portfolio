import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Certifications",
  alternates: { canonical: "/certifications" },
};

export default function Page() {
  return <Portfolio section="certifications" />;
}
