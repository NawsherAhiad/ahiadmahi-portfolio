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
            <div className="role-date">May 2026 – Present</div>
            <div>
              <div className="kicker">F7 Logic</div>
              <h3>Independent Software Development</h3>
              <ul>
                <li>
                  Developing client-oriented software solutions, including web
                  applications, payment gateway integrations and database
                  systems.
                </li>
                <li>
                  Designing, implementing and deploying full-stack applications.
                </li>
              </ul>
            </div>
          </article>
          <article className="role">
            <div className="role-date">Dec 2025 – Mar 2026</div>
            <div>
              <div className="kicker">TechnoNext Software Ltd.</div>
              <h3>Junior Data Analyst</h3>
              <ul>
                <li>
                  Developed analytics and reporting for e-commerce and
                  ride-sharing, including Power BI, Metabase, BIRT and Excel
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
            <div className="role-date">2024 – 2025</div>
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
                  to support business decision-making.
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
            <div className="role-date">2023 – 2024</div>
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
                  Built reporting and optimized Oracle and MySQL database
                  queries.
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
            <div className="role-date">May – Jul 2023</div>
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
