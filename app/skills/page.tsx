import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "Technical expertise",
  alternates: { canonical: "/skills" },
};

export default function Page() {
  return (
    <>
      <PageHeading
        title={"Technical expertise"}
        description={
          "Languages, methods, frameworks, and tools across computer science and engineering."
        }
      />
      <div className="page-body skills-page">
        <div className="skills-grid">
          <div>
            <h3>AI &amp; Machine Learning</h3>
            <p>
              Machine learning, deep learning, data mining, clustering,
              evolutionary optimization, LLMs, RAG, semantic retrieval,
              LangChain, scikit-learn, Keras, TensorFlow, PyTorch
            </p>
          </div>
          <div>
            <h3>Programming</h3>
            <p>Python, Java, C, C++, JavaScript, PHP, PL/SQL, DAX</p>
          </div>
          <div>
            <h3>Data &amp; Databases</h3>
            <p>
              SQL, PostgreSQL, Oracle, MySQL, SQL Server, data modeling, data
              warehouses, SQL optimization, Power BI, Power Query, Microsoft
              Fabric, Metabase, BIRT, Excel
            </p>
          </div>
          <div>
            <h3>Software Engineering</h3>
            <p>
              Next.js, FastAPI, Flask, Django, REST APIs, API integration, Docker,
              Postman, Git, data structures, algorithms, object-oriented programming
            </p>
          </div>
          <div>
            <h3>Analysis &amp; Scientific Tools</h3>
            <p>
              Pandas, NumPy, Matplotlib, statistical analysis, data
              visualization, LaTeX
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
