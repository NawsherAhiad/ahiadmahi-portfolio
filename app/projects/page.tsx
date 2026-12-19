import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Technical projects",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return <Portfolio section="projects" />;
}
