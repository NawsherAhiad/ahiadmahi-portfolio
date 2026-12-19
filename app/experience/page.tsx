import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Professional experience",
  alternates: { canonical: "/experience" },
};

export default function Page() {
  return <Portfolio section="experience" />;
}
