import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <>
      <PageHeading
        title={"About"}
        description={
          "Academic background, research direction, and professional interests."
        }
      />
      <div className="page-body about-page">
        <div className="about-layout">
          <div>
            <p>
              I am a computer science and engineering graduate from East West
              University with a foundation in algorithms, databases, machine
              learning, and software engineering. My academic work spans
              density-based clustering, evolutionary optimization, and transfer
              learning for medical imaging.
            </p>
            <p>
              Professionally, I have worked across data analytics, database
              design, software automation, and API-driven applications. Teaching
              and mentoring have strengthened my ability to communicate
              technical ideas and collaborate with others.
            </p>
            <p className="callout">
              I am seeking graduate research opportunities where I can
              contribute to machine learning, intelligent algorithms, and
              data-intensive systems.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
