import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Extracurricular activities",
  alternates: { canonical: "/activities" },
};

export default function Page() {
  return <Portfolio section="activities" />;
}
