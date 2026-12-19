import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Teaching & mentorship",
  alternates: { canonical: "/teaching" },
};

export default function Page() {
  return <Portfolio section="teaching" />;
}
