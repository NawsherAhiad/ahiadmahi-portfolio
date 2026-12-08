import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";
import ProjectGallery from "@/components/project-gallery";

export const metadata: Metadata = {
  title: "Technical projects",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return (
    <>
      <PageHeading
        title={"Technical projects"}
        description={
          "Applied work in AI, data engineering, databases, and software development."
        }
      />
      <div className="page-body projects-page">
        <ProjectGallery />
        <div className="project-footer">
          <a
            className="btn secondary"
            href="https://github.com/NawsherAhiad"
            target="_blank"
            rel="noopener"
          >
            Explore GitHub profile
          </a>
        </div>
      </div>
    </>
  );
}
