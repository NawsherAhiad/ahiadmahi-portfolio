import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "Professional experience",
  alternates: { canonical: "/experience" },
};

export default function Page() {
  return (
    <>
      <PageHeading
        title={"Professional experience"}
        description={
          "Professional experience in data analytics, software engineering, and operational systems."
        }
      />
      <div className="page-body experience-page">
        <div className="timeline">
          <article className="role">
            <div className="role-date">Jun 2026 – Present</div>
            <div>
              <div className="kicker">F7 Logic</div>
              <h3>Software Developer (Self-employed)</h3>
              <ul>
                <li>
                  Built a donation platform with an integrated payment gateway
                  and a website for a construction company.
                </li>
                <li>
                  Built REST APIs with FastAPI, designed relational databases
                  in PostgreSQL and developed web applications with Next.js.
                </li>
              </ul>
            </div>
          </article>
          <article className="role">
            <div className="role-date">Dec 2025 – Mar 2026</div>
            <div>
              <div className="kicker">TechnoNext Software Ltd.</div>
              <h3>Data Analyst Intern</h3>
              <ul>
                <li>
                  Developed analytics and reporting for e-commerce and
                  ride-sharing, including Power BI, Metabase, Java BIRT and Excel
                  dashboards.
                </li>
                <li>
                  Optimized SQL with window functions, automated data
                  preparation in Python, and designed PostgreSQL schemas using
                  triggers and indexes.
                </li>
              </ul>
              <div className="tags">
                <span>PostgreSQL</span>
                <span>Power BI</span>
                <span>Python</span>
                <span>Metabase</span>
              </div>
            </div>
          </article>
          <article className="role">
            <div className="role-date">Nov 2024 – Feb 2025</div>
            <div>
              <div className="kicker">Data Crafters LLC</div>
              <h3>Data Analyst Intern</h3>
              <ul>
                <li>
                  Cleaned, transformed, and modeled data using SQL, Python and
                  advanced Excel.
                </li>
                <li>
                  Designed interactive Power BI reports with DAX and Power Query
                  and checked the data for accuracy and consistency.
                </li>
              </ul>
              <div className="tags">
                <span>SQL</span>
                <span>DAX</span>
                <span>Power Query</span>
              </div>
            </div>
          </article>
          <article className="role">
            <div className="role-date">Aug 2023 – Feb 2024</div>
            <div>
              <div className="kicker">SSL Wireless · Service Assurance</div>
              <h3>Associate Operational and Software Engineer</h3>
              <ul>
                <li>
                  Improved Push SMS Service Telebot system efficiency by 95%
                  through SQL query optimization.
                </li>
                <li>
                  Developed two Flask-based Telegram bots, integrated APIs, and
                  supported fault and risk management for SMS and TopUp
                  operations.
                </li>
                <li>
                  Reduced data retrieval time from 10–12 minutes to 3–4 seconds
                  by optimizing SQL queries and indexes in Oracle and MySQL.
                </li>
              </ul>
              <div className="tags">
                <span>Flask</span>
                <span>Oracle</span>
                <span>MySQL</span>
                <span>REST APIs</span>
              </div>
            </div>
          </article>
          <article className="role">
            <div className="role-date">May 2023 – Jul 2023</div>
            <div>
              <div className="kicker">ADN DigiNet</div>
              <h3>Trainee Software Engineer · Artificial Intelligence</h3>
              <ul>
                <li>
                  Contributed to an electronics recommendation system and an
                  AI-based cattle weight estimation system.
                </li>
                <li>Worked with SQL and databases for the SMS platform.</li>
              </ul>
              <div className="tags">
                <span>Machine learning</span>
                <span>Image processing</span>
                <span>SQL</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
