import type { Metadata } from "next";
import { Portfolio } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Home",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <Portfolio section="home" />;
}
