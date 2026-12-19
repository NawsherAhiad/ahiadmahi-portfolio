import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Education & awards",
  alternates: { canonical: "/education" },
};

export default function Page() {
  return <Portfolio section="education" />;
}
