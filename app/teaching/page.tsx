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
          "Teaching assistantships and competitive programming mentorship at East West University."
        }
      />
      <div className="page-body teaching-page">
        <div className="teaching-grid">
          <article>
            <div className="kicker">2023 &amp; 2024</div>
            <h3>Graduate Teaching Assistant</h3>
            <p>
              Supported course delivery, laboratory sessions and student
              evaluations under Dr. Ashis Talukder and Dr. Hasan Mahmood Aminul
              Islam.
            </p>
            <div className="tags">
              <span>Structured Programming</span>
              <span>Java OOP</span>
              <span>Digital Logic</span>
              <span>Computer Networks</span>
              <span>Data Structures</span>
            </div>
          </article>
          <article>
            <div className="kicker">2021 &amp; 2022</div>
            <h3>Undergraduate Teaching Assistant</h3>
            <p>
              Conducted labs and grading under Dr. Shamim H. Ripon and Riddho
              Ridwanul Haque.
            </p>
            <div className="tags">
              <span>Data Structures &amp; Algorithms</span>
              <span>Software Engineering</span>
              <span>Testing &amp; QA</span>
              <span>Structured Programming</span>
            </div>
          </article>
          <article>
            <div className="kicker">Competitive programming</div>
            <h3>Assistant Coach, ACM ICPC EWU Team</h3>
            <p>
              Mentored university students in problem-solving, algorithms and
              competitive programming.
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
