import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home",
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <div className="home-intro">
        <div className="home-main">
          <div className="eyebrow">Computer Science &amp; Engineering</div>
          <h1>
            Md. Ahied Mahi
            <br className="desktop-break" /> Chowdhury
          </h1>
          <p className="lead">
            Machine learning, data mining &amp; intelligent systems
          </p>
          <p>
            I am a computer science graduate from East West University,
            Bangladesh, with peer-reviewed research in density-based clustering
            and medical image classification, and industry experience in data
            analytics and software engineering.
          </p>
          <p>
            I am particularly interested in unsupervised learning, evolutionary
            optimization, database systems and retrieval-augmented generation. I am seeking graduate research opportunities in these
            areas.
          </p>
          <div className="home-actions">
            <Link className="btn primary" href="/research">
              Research &amp; publications
            </Link>
            <a
              className="btn secondary"
              href="/assets/CV_academics_Md_Ahied_Mahi_Chowdhury.pdf"
              target="_blank"
              rel="noopener"
            >
              Curriculum vitae
            </a>
          </div>
        </div>
        <aside className="profile">
          <div className="profile-head">Academic profile</div>
          <img
            className="profile-portrait"
            src="/assets/portrait.webp"
            alt="Portrait of Md. Ahied Mahi Chowdhury"
            width="300"
            height="400"
          />
          <dl>
            <div>
              <dt>Education</dt>
              <dd>
                B.Sc. in Computer Science &amp; Engineering
                <br />
                <span>East West University, Jan 2018 – Sep 2022</span>
              </dd>
            </div>
            <div>
              <dt>Academic standing</dt>
              <dd>
                CGPA 3.69 / 4.00
                <br />
                <span>Thesis GPA 4.00 / 4.00</span>
              </dd>
            </div>
            <div>
              <dt>Research identity</dt>
              <dd>
                <a
                  href="https://orcid.org/0009-0008-1826-924X"
                  target="_blank"
                  rel="noopener"
                >
                  ORCID 0009-0008-1826-924X
                </a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Dhaka, Bangladesh</dd>
            </div>
          </dl>
          <a className="profile-email" href="mailto:ahiedmahi17@gmail.com">
            ahiedmahi17@gmail.com
          </a>
        </aside>
      </div>
      <div className="honor-note">
        <strong>Academic distinction</strong> · 100% Merit Scholarship &amp;
        Dean’s List, East West University
      </div>
      <section className="home-section">
        <div className="section-line">
          <h2>Selected publications</h2>
          <Link href="/research">All research</Link>
        </div>
        <article className="pub-preview">
          <div className="pub-type">IEEE · 2022</div>
          <div>
            <h3>
              <Link href="/research#clustering">
                Neighborhood Distance Estimation for Tree-Based Hybrid Genetic
                Algorithm for Density-Based Data Clustering
              </Link>
            </h3>
            <p>
              4th International Conference on Electrical, Computer &amp;
              Telecommunication Engineering (ICECTE)
            </p>
            <div className="paper-links">
              <a
                href="https://doi.org/10.1109/ICECTE57896.2022.10114536"
                target="_blank"
                rel="noopener"
              >
                DOI
              </a>
              <a
                href="/assets/clustering-paper.pdf"
                target="_blank"
                rel="noopener"
              >
                PDF
              </a>
            </div>
          </div>
        </article>
        <article className="pub-preview">
          <div className="pub-type">IJACSA · 2022</div>
          <div>
            <h3>
              <Link href="/research#brain">
                Automated Brain Disease Classification Using Transfer Learning
                Based Deep Learning Models
              </Link>
            </h3>
            <p>
              International Journal of Advanced Computer Science and
              Applications, Vol. 13, No. 9
            </p>
            <div className="paper-links">
              <a
                href="https://doi.org/10.14569/IJACSA.2022.01309109"
                target="_blank"
                rel="noopener"
              >
                DOI
              </a>
              <a
                href="/assets/brain-disease-paper.pdf"
                target="_blank"
                rel="noopener"
              >
                PDF
              </a>
            </div>
          </div>
        </article>
      </section>
      <section className="home-section">
        <div className="section-line">
          <h2>Research interests</h2>
          <Link href="/research#interests">Details</Link>
        </div>
        <div className="research-interests">
          <span>Unsupervised learning</span>
          <span>Density-based clustering</span>
          <span>Evolutionary optimization</span>
          <span>Database systems</span>
          <span>Large language models</span>
          <span>Retrieval-augmented generation</span>
          <span>Intelligent systems</span>
        </div>
      </section>
      <section className="home-section">
        <div className="section-line">
          <h2>Academic &amp; professional background</h2>
        </div>
        <div className="overview-list">
          <Link href="/education">
            <b>Education &amp; awards</b>
            <span>
              East West University · 100% Merit Scholarship · Dean’s List
            </span>
          </Link>
          <Link href="/teaching">
            <b>Teaching &amp; mentorship</b>
            <span>
              Graduate and Undergraduate Teaching Assistant · ACM ICPC coaching
            </span>
          </Link>
          <Link href="/experience">
            <b>Professional experience</b>
            <span>F7 Logic · TechnoNext · Data Crafters · SSL Wireless · ADN DigiNet</span>
          </Link>
          <Link href="/projects">
            <b>Projects</b>
            <span>
              14 projects in AI, databases, automation and software engineering
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
