import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteShell from "@/components/site-shell";
import "./globals.css";
import { read } from "@/lib/store";
import { settings } from "@/lib/portfolio";
export const dynamic = "force-dynamic";

const description =
  "Academic and professional portfolio of Md. Ahied Mahi Chowdhury, computer science researcher and data analyst.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahiadchowdhury.me"),
  title: {
    default: "Md. Ahied Mahi Chowdhury — Research & Engineering",
    template: "%s | Md. Ahied Mahi Chowdhury",
  },
  description,
  icons: { icon: "/assets/mark.svg" },
  openGraph: {
    title: "Md. Ahied Mahi Chowdhury — Research & Engineering",
    description,
    type: "website",
    images: ["/assets/portrait.webp"],
  },
};

const themeScript = `try{var theme=localStorage.getItem('ahied-theme'); if(theme==='dark'||theme==='light')document.documentElement.dataset.theme=theme}catch(e){}`;

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteShell site={settings((await read()).content)}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
