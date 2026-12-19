import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "Research & publications",
  alternates: { canonical: "/research" },
};

export default function Page() {
  return (
    <>
      <PageHeading
        title={"Research & publications"}
        description={
          "Peer-reviewed scholarship in machine learning, optimization, and computer vision."
        }
      />
      <div className="page-body research-page">
        <div className="research-grid">
          <article className="paper" id="clustering">
            <div className="paper-body">
              <div className="kicker">IEEE ICECTE · December 2022</div>
              <h3>
                Neighborhood Distance Estimation for Tree-Based Hybrid Genetic
                Algorithm for Density-Based Data Clustering
              </h3>
              <p className="authors">
                Mashuk Khan, <strong>Md. Ahied Mahi Chowdhury</strong>, Noureen
                Meem, Mozammel Khan.
              </p>
              <p className="paper-meta">
                IEEE 4th International Conference on Electrical, Computer &amp;
                Telecommunication Engineering · Rajshahi, Bangladesh · pp. 52–55 · Scopus indexed
              </p>
              <p>
                For my undergraduate thesis, I implemented a method in C to
                select the neighborhood distance ε for a tree-based hybrid
                genetic algorithm. An improved S_Dbw index compared candidate
                partitions using within-cluster scatter and density between
                clusters. I used class labels only for evaluation on Seeds,
                Wine, Parkinson’s and Iris. On Iris, overlap between versicolor
                and virginica made the two species difficult to distinguish.
              </p>
              <div className="tags">
                <span>Clustering</span>
                <span>Genetic algorithms</span>
                <span>Optimization</span>
              </div>
              <div className="paper-links">
                <a
                  href="https://doi.org/10.1109/ICECTE57896.2022.10114536"
                  target="_blank"
                  rel="noopener"
                >
                  Publisher / DOI
                </a>
                <a
                  href="/assets/clustering-paper.pdf"
                  target="_blank"
                  rel="noopener"
                >
                  Read paper PDF
                </a>
              </div>
            </div>
          </article>
          <article className="paper" id="brain">
            <div className="paper-body">
              <div className="kicker">IJACSA · September 2022</div>
              <h3>
                Automated Brain Disease Classification Using Transfer Learning
                Based Deep Learning Models
              </h3>
              <p className="authors">
                Farhana Alam, Farhana Chowdhury Tisha, Sara Anisa Rahman, Samia
                Sultana, <strong>Md. Ahied Mahi Chowdhury</strong>, Ahmed Wasif
                Reza, Mohammad Shamsul Arefin.
              </p>
              <p className="paper-meta">
                International Journal of Advanced Computer Science and
                Applications · Vol. 13, No. 9, pp. 941–949 · Scopus &amp; Web of
                Science (ESCI)
              </p>
              <p>
                Compares six pretrained CNN architectures across brain tumor and
                Alzheimer's MRI datasets. The study reports 98–99% test accuracy
                on the combined brain tumor dataset, with lower results on other
                datasets.
              </p>
              <div className="tags">
                <span>Deep learning</span>
                <span>Computer vision</span>
                <span>Medical imaging</span>
              </div>
              <div className="paper-links">
                <a
                  href="https://doi.org/10.14569/IJACSA.2022.01309109"
                  target="_blank"
                  rel="noopener"
                >
                  Publisher / DOI
                </a>
                <a
                  href="/assets/brain-disease-paper.pdf"
                  target="_blank"
                  rel="noopener"
                >
                  Read paper PDF
                </a>
              </div>
            </div>
          </article>
        </div>
        <div className="interest-panel" id="interests">
          <h3>Research interests</h3>
          <div className="interest-grid">
            <div>
              <b>Learning &amp; optimization</b>
              <p>
                Data mining, representation learning, unsupervised learning,
                density-based clustering and cluster validation. I study how
                evolutionary algorithms can evaluate candidate clusterings efficiently.
              </p>
            </div>
            <div>
              <b>Language &amp; retrieval</b>
              <p>
                LLMs, retrieval-augmented generation, semantic retrieval and
                chunking strategies.
              </p>
            </div>
            <div>
              <b>Databases &amp; intelligent systems</b>
              <p>
                Query optimization, in-database computation, machine learning
                for databases, AI-driven software engineering and applied deep learning.
              </p>
            </div>
          </div>
          <a
            href="https://orcid.org/0009-0008-1826-924X"
            target="_blank"
            rel="noopener"
            className="inline-link"
          >
            ORCID: 0009-0008-1826-924X
          </a>
        </div>
      </div>
    </>
  );
}
