import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "Certifications",
  alternates: { canonical: "/certifications" },
};

export default function Page() {
  return (
    <>
      <PageHeading
        title={"Certifications"}
        description={
          "Professional credentials and continuing technical education."
        }
      />
      <div className="page-body certifications-page">
        <div className="credential-section-label">
          Professional certification
        </div>
        <article className="credential-feature">
          <a
            className="credential-preview"
            href="/assets/credentials/microsoft.webp"
            target="_blank"
            rel="noopener"
            aria-label="Open full-size Power BI Data Analyst Associate certificate"
          >
            <img
              src="/assets/credentials/microsoft.webp"
              alt="Power BI Data Analyst Associate — original issuer certificate for Md. Ahied Mahi Chowdhury"
              loading="lazy"
            />
            <span>
              View full certificate <span aria-hidden="true">↗</span>
            </span>
          </a>
          <div className="credential-feature-copy">
            <div className="credential-issuer">
              <img
                src="/assets/credentials/logo-microsoft.webp"
                alt=""
                loading="lazy"
              />
              <span>Microsoft</span>
            </div>
            <h2>Power BI Data Analyst Associate</h2>
            <p>Microsoft Certified · PL-300</p>
            <p>Issued 21 July 2026 · Expires 22 July 2027</p>
            <p>Credential ID: 692415EF6678CBCA</p>
            <a
              className="credential-verify"
              href="https://learn.microsoft.com/api/credentials/share/en-us/MdAhiedMahiChowdhury-4596/692415EF6678CBCA?sharingId=81386C390FFC82AF"
              target="_blank"
              rel="noopener noreferrer"
            >
              Verify with issuer <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
        <div className="credential-section-label credential-secondary">
          Technical skills &amp; course credentials
        </div>
        <p className="credential-note">
          Certificate previews are sourced from the issuing websites. Select an
          image to inspect the full certificate, or follow the verification link
          to its original issuer.
        </p>
        <div className="credential-gallery">
          <article className="credential-card">
            <a
              className="credential-preview"
              href="/assets/credentials/datacamp.webp"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size Associate Data Engineer in SQL certificate"
            >
              <img
                src="/assets/credentials/datacamp.webp"
                alt="Associate Data Engineer in SQL — original issuer certificate for Md. Ahied Mahi Chowdhury"
                loading="lazy"
              />
              <span>
                View full certificate <span aria-hidden="true">↗</span>
              </span>
            </a>
            <div className="credential-copy">
              <div className="credential-issuer">
                <img
                  src="/assets/credentials/logo-datacamp.webp"
                  alt=""
                  loading="lazy"
                />
                <span>DataCamp</span>
              </div>
              <h3>Associate Data Engineer in SQL</h3>
              <p>Statement of Accomplishment · 10 January 2026</p>
              <a
                className="credential-verify"
                href="https://www.datacamp.com/statement-of-accomplishment/track/0ec47cbdc7c9408a866f18a37bf417b0221498e5?raw=1"
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify with issuer <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="credential-card">
            <a
              className="credential-preview"
              href="/assets/credentials/sql-advanced.webp"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size SQL (Advanced) certificate"
            >
              <img
                src="/assets/credentials/sql-advanced.webp"
                alt="SQL (Advanced) — original issuer certificate for Md. Ahied Mahi Chowdhury"
                loading="lazy"
              />
              <span>
                View full certificate <span aria-hidden="true">↗</span>
              </span>
            </a>
            <div className="credential-copy">
              <div className="credential-issuer">
                <img
                  src="/assets/credentials/logo-hackerrank.webp"
                  alt=""
                  loading="lazy"
                />
                <span>HackerRank</span>
              </div>
              <h3>SQL (Advanced)</h3>
              <p>Skills certification · 15 June 2025</p>
              <a
                className="credential-verify"
                href="https://www.hackerrank.com/certificates/e1805f4a1ba6"
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify with issuer <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="credential-card">
            <a
              className="credential-preview"
              href="/assets/credentials/software-engineer.webp"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size Software Engineer certificate"
            >
              <img
                src="/assets/credentials/software-engineer.webp"
                alt="Software Engineer — original issuer certificate for Md. Ahied Mahi Chowdhury"
                loading="lazy"
              />
              <span>
                View full certificate <span aria-hidden="true">↗</span>
              </span>
            </a>
            <div className="credential-copy">
              <div className="credential-issuer">
                <img
                  src="/assets/credentials/logo-hackerrank.webp"
                  alt=""
                  loading="lazy"
                />
                <span>HackerRank</span>
              </div>
              <h3>Software Engineer</h3>
              <p>Skills certification</p>
              <a
                className="credential-verify"
                href="https://www.hackerrank.com/certificates/735b45db3db9"
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify with issuer <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="credential-card">
            <a
              className="credential-preview"
              href="/assets/credentials/rest-api.webp"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size REST API (Intermediate) certificate"
            >
              <img
                src="/assets/credentials/rest-api.webp"
                alt="REST API (Intermediate) — original issuer certificate for Md. Ahied Mahi Chowdhury"
                loading="lazy"
              />
              <span>
                View full certificate <span aria-hidden="true">↗</span>
              </span>
            </a>
            <div className="credential-copy">
              <div className="credential-issuer">
                <img
                  src="/assets/credentials/logo-hackerrank.webp"
                  alt=""
                  loading="lazy"
                />
                <span>HackerRank</span>
              </div>
              <h3>REST API (Intermediate)</h3>
              <p>Skills certification · 16 June 2025</p>
              <a
                className="credential-verify"
                href="https://www.hackerrank.com/certificates/iframe/157be0e4eed6"
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify with issuer <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="credential-card">
            <a
              className="credential-preview"
              href="/assets/credentials/problem-solving.webp"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size Problem Solving (Intermediate) certificate"
            >
              <img
                src="/assets/credentials/problem-solving.webp"
                alt="Problem Solving (Intermediate) — original issuer certificate for Md. Ahied Mahi Chowdhury"
                loading="lazy"
              />
              <span>
                View full certificate <span aria-hidden="true">↗</span>
              </span>
            </a>
            <div className="credential-copy">
              <div className="credential-issuer">
                <img
                  src="/assets/credentials/logo-hackerrank.webp"
                  alt=""
                  loading="lazy"
                />
                <span>HackerRank</span>
              </div>
              <h3>Problem Solving (Intermediate)</h3>
              <p>Skills certification · 25 June 2025</p>
              <a
                className="credential-verify"
                href="https://www.hackerrank.com/certificates/02d61217f7a4"
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify with issuer <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="credential-card">
            <a
              className="credential-preview"
              href="/assets/credentials/python-basic.webp"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size Python (Basic) certificate"
            >
              <img
                src="/assets/credentials/python-basic.webp"
                alt="Python (Basic) — original issuer certificate for Md. Ahied Mahi Chowdhury"
                loading="lazy"
              />
              <span>
                View full certificate <span aria-hidden="true">↗</span>
              </span>
            </a>
            <div className="credential-copy">
              <div className="credential-issuer">
                <img
                  src="/assets/credentials/logo-hackerrank.webp"
                  alt=""
                  loading="lazy"
                />
                <span>HackerRank</span>
              </div>
              <h3>Python (Basic)</h3>
              <p>Skills certification · 31 March 2022</p>
              <a
                className="credential-verify"
                href="https://www.hackerrank.com/certificates/f1632e6efe39"
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify with issuer <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="credential-card">
            <a
              className="credential-preview"
              href="/assets/credentials/kaggle.webp"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size Intro to Deep Learning certificate"
            >
              <img
                src="/assets/credentials/kaggle.webp"
                alt="Intro to Deep Learning — original issuer certificate for Md. Ahied Mahi Chowdhury"
                loading="lazy"
              />
              <span>
                View full certificate <span aria-hidden="true">↗</span>
              </span>
            </a>
            <div className="credential-copy">
              <div className="credential-issuer">
                <img
                  src="/assets/credentials/logo-kaggle.webp"
                  alt=""
                  loading="lazy"
                />
                <span>Kaggle</span>
              </div>
              <h3>Intro to Deep Learning</h3>
              <p>Course completion · 8 September 2023</p>
              <a
                className="credential-verify"
                href="https://www.kaggle.com/learn/certification/mdahiedmahichowdhury/intro-to-deep-learning"
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify with issuer <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="credential-card">
            <a
              className="credential-preview"
              href="/assets/credentials/coursera.webp"
              target="_blank"
              rel="noopener"
              aria-label="Open full-size SQL for Data Science certificate"
            >
              <img
                src="/assets/credentials/coursera.webp"
                alt="SQL for Data Science — original issuer certificate for Md. Ahied Mahi Chowdhury"
                loading="lazy"
              />
              <span>
                View full certificate <span aria-hidden="true">↗</span>
              </span>
            </a>
            <div className="credential-copy">
              <div className="credential-issuer">
                <img
                  src="/assets/credentials/logo-coursera.webp"
                  alt=""
                  loading="lazy"
                />
                <span>Coursera · University of California, Davis</span>
              </div>
              <h3>SQL for Data Science</h3>
              <p>Course completion · 2 July 2020</p>
              <a
                className="credential-verify"
                href="https://coursera.org/verify/NK2DM9NWY597"
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify with issuer <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
        <section className="credential-distinction">
          <div>
            <div className="credential-issuer">
              <img
                src="/assets/credentials/logo-hackerrank.webp"
                alt=""
                loading="lazy"
              />
              <span>HackerRank</span>
            </div>
            <h3>Gold Badge in Problem Solving</h3>
            <p>Platform achievement</p>
          </div>
          <a
            className="credential-verify"
            href="https://www.hackerrank.com/profile/AhiadMahi"
            target="_blank"
            rel="noopener noreferrer"
          >
            View HackerRank profile <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </>
  );
}
