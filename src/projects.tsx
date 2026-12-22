import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <main className="projects-page">
    <nav aria-label="Main navigation">
      <a href="/">Home</a>{' · '}
      <a href="/work/">Work</a>{' · '}
      <a href="/projects/" aria-current="page">Projects</a>
    </nav>

    <header>
      <h1>Projects</h1>
    </header>
    <section aria-label="Project write-ups">
      <article>
        <h2>Cross-Domain Anomaly Detection</h2>
        <p>
          Compared ten unsupervised anomaly-detection methods using
          healthcare, finance, cybersecurity, and environmental datasets. I
          handled the preprocessing, feature engineering, exploratory
          analysis, and evaluation with precision, recall, F1 score, and
          AUC-ROC.
        </p>
      </article>

      <article>
        <h2>Bias Mitigation in AI-Driven HR Systems</h2>
        <p>
          Looked into bias in recruitment and performance-evaluation models
          with Graph Neural Networks to capture relationships between
          applicant profiles. I explored fairness metrics and mitigation
          approaches, including the trade-off between accuracy and fairness.
        </p>
      </article>

      <article>
        <h2>Phishing Website Detection</h2>
        <p>
          Built a Python and Django app that uses a Random Forest model to
          classify websites, with model inference wired into the application
          flow.
        </p>
      </article>
    </section>
    <section className="publications">
      <h2>Publications</h2>
      <ul>
        <li>
          <a
            href="https://ceur-ws.org/Vol-3839/paper1.pdf"
            target="_blank"
            rel="noreferrer"
          >
            A Comprehensive Strategy to Bias Mitigation in Human Resource
            Decision Systems
          </a>{' '}
          · CEUR Workshop Proceedings · November 2024
        </li>
        <li>
          <a
            href="https://www.ijert.org/phishing-website-detection-using-ml"
            target="_blank"
            rel="noreferrer"
          >
            Detecting Phishing Websites Using Machine Learning
          </a>{' '}
          · International Journal of Engineering Research &amp; Technology ·
          August 2021
        </li>
      </ul>
    </section>
  </main>,
)
