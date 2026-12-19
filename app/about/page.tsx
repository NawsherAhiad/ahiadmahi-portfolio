import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <Portfolio section="about" />;
}
