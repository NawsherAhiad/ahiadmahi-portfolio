import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Technical expertise",
  alternates: { canonical: "/skills" },
};

export default function Page() {
  return <Portfolio section="skills" />;
}
