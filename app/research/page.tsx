import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Research & publications",
  alternates: { canonical: "/research" },
};

export default function Page() {
  return <Portfolio section="research" />;
}
