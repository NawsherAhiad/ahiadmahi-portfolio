import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "Teaching & mentorship",
  alternates: { canonical: "/teaching" },
};

export default function Page() {
  return (
    <>
      <PageHeading
        title={"Teaching & mentorship"}
        description={
          "Teaching assistantships and competitive programming mentorship in the Department of Computer Science and Engineering at East West University, Dhaka, Bangladesh."
        }
      />
      <div className="page-body teaching-page">
        <div className="teaching-grid">
          <article>
            <div className="kicker">Feb 2023 – May 2023 · Jan 2024 – Jun 2024</div>
            <h3>Graduate Teaching Assistant</h3>
            <p>
              Supported course delivery, laboratory sessions and student
              evaluations under Dr. Ashis Talukder and Dr. Hasan Mahmood Aminul
              Islam.
            </p>
            <div className="tags">
              <span>Structured Programming</span>
              <span>Object-Oriented Programming</span>
              <span>Digital Logic Design</span>
              <span>Computer Networks</span>
              <span>Database Systems</span>
            </div>
          </article>
          <article>
            <div className="kicker">Feb 2021 – Sep 2022</div>
            <h3>Undergraduate Teaching Assistant</h3>
            <p>
              Conducted labs and grading under Dr. Shamim H. Ripon and Mr. Riddho
              Ridwanul Haque.
            </p>
            <div className="tags">
              <span>Data Structures &amp; Algorithms</span>
              <span>Software Engineering</span>
              <span>Software Testing &amp; Quality Assurance</span>
              <span>Structured Programming</span>
            </div>
          </article>
          <article>
            <div className="kicker">Competitive programming</div>
            <h3>Assistant Coach, ACM ICPC EWU Team</h3>
            <p>
              As a graduate teaching assistant, I mentored students in problem-solving, algorithms and
              competitive programming.
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
