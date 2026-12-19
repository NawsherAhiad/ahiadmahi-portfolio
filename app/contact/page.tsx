import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Contact & CV",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <Portfolio section="contact" />;
}
