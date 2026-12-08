import type { Metadata } from "next";
import Link from "next/link";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "Contact & CV",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <>
      <PageHeading
        title={"Contact & CV"}
        description={
          "Research collaboration, graduate opportunities, and professional enquiries."
        }
      />
      <div className="page-body contact-page">
        <div className="contact-details">
          <div>
            <h2>Email</h2>
            <a href="mailto:ahiedmahi17@gmail.com">ahiedmahi17@gmail.com</a>
            <p>
              Available for enquiries concerning research and graduate
              opportunities, collaboration, or professional projects.
            </p>
          </div>
          <div>
            <h2>Professional profiles</h2>
            <ul>
              <li>
                <a
                  href="https://www.linkedin.com/in/muhammed-ahiad/"
                  target="_blank"
                  rel="noopener"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/NawsherAhiad"
                  target="_blank"
                  rel="noopener"
                >
                  GitHub — NawsherAhiad
                </a>
              </li>
              <li>
                <a
                  href="https://orcid.org/0009-0008-1826-924X"
                  target="_blank"
                  rel="noopener"
                >
                  ORCID — 0009-0008-1826-924X
                </a>
              </li>
              <li>
                <a
                  href="https://www.hackerrank.com/AhiadMahi"
                  target="_blank"
                  rel="noopener"
                >
                  HackerRank — AhiadMahi
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Curriculum vitae</h2>
            <div className="home-actions">
              <a
                className="btn primary"
                href="/assets/CV_academics_Md_Ahied_Mahi_Chowdhury.pdf"
                target="_blank"
                rel="noopener"
              >
                Academic CV (PDF)
              </a>
              <a
                className="btn secondary"
                href="/assets/professional-cv.pdf"
                target="_blank"
                rel="noopener"
              >
                Professional CV (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
