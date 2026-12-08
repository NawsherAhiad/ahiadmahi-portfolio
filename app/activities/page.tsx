import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "Extracurricular activities",
  alternates: { canonical: "/activities" },
};

export default function Page() {
  return (
    <>
      <PageHeading
        title={"Extracurricular activities"}
        description={
          "Athletics, creative expression, and community engagement."
        }
      />
      <div className="page-body beyond-page">
        <div className="eca-grid">
          <article className="eca-item">
            <figure className="eca-photo">
              <div className="eca-photo-placeholder">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
                <span>Activity photograph pending</span>
              </div>
            </figure>
            <div className="eca-copy">
              <div className="kicker">Athletics</div>
              <h3>EWU 5K Run</h3>
              <p>
                Participated in the East West University 5K running event,
                embracing endurance and personal discipline.
              </p>
            </div>
          </article>
          <article className="eca-item">
            <figure className="eca-photo">
              <div className="eca-photo-placeholder">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
                <span>Activity photograph pending</span>
              </div>
            </figure>
            <div className="eca-copy">
              <div className="kicker">Culture &amp; creativity</div>
              <h3>Rap Music Performance</h3>
              <p>
                Performed rap music during the IEEE Day celebration at East West
                University, exploring creative expression and stage performance.
              </p>
            </div>
          </article>
          <article className="eca-item">
            <figure className="eca-photo">
              <div className="eca-photo-placeholder">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
                <span>Activity photograph pending</span>
              </div>
            </figure>
            <div className="eca-copy">
              <div className="kicker">Humanitarian engagement</div>
              <h3>
                Global Institute for One Health, Youth and Climate Resilience
              </h3>
              <p>
                Involved in voluntary humanitarian initiatives, including
                planning rural school outreach on responsible AI and
                noncommunicable disease prevention.
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
