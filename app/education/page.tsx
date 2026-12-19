import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "Education & awards",
  alternates: { canonical: "/education" },
};

export default function Page() {
  return (
    <>
      <PageHeading
        title={"Education & awards"}
        description={
          "Degree, undergraduate research, and recognition for academic excellence."
        }
      />
      <div className="page-body education-page">
        <div className="education-grid">
          <article className="education-main">
            <div className="kicker">Jan 2018 – Sep 2022 · Dhaka, Bangladesh</div>
            <h3>East West University</h3>
            <p className="degree">
              B.Sc. in Computer Science &amp; Engineering
            </p>
            <div className="edu-stats">
              <div>
                <strong>
                  3.69<span>/4.00</span>
                </strong>
                <small>CGPA</small>
              </div>
              <div>
                <strong>
                  4.00<span>/4.00</span>
                </strong>
                <small>Thesis GPA</small>
              </div>
            </div>
            <p>Degree conferred in March 2023.</p>
            <h4>Undergraduate thesis · 2022</h4>
            <p>
              Neighborhood Distance Estimation for Tree-Based Hybrid Genetic
              Algorithm for Density-Based Data Clustering.
            </p>
            <p className="muted">
              Supervisor: Prof. Dr. Md. Mozammel Huq Azad Khan
            </p>
          </article>
          <article className="award">
            <div className="kicker">January 2021</div>
            <h3>
              100% Merit Scholarship
              <br />
              &amp; Dean’s List
            </h3>
            <p>
              Recognized by East West University for achieving a CGPA of 3.94/4.00
              across three consecutive semesters (Spring–Fall 2020).
            </p>
            <div className="award-line"></div>
            <h4>22nd Convocation · East West University</h4>
            <p>
              Ranked 24th among 334 Computer Science and Engineering graduates
              (top 7.2%).
            </p>
          </article>
        </div>
        <div className="small-edu">
          <div>
            <b>Ideal College</b>
            <span>
              Higher Secondary Certificate · 2014–2015 · GPA 4.83/5.00
            </span>
          </div>
          <div>
            <b>New Model Multilateral High School</b>
            <span>
              Secondary School Certificate · 2012–2013 · GPA 5.00/5.00
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
