import { createRoot } from 'react-dom/client'
import './App.css'

createRoot(document.getElementById('root')!).render(
  <main>
    <nav aria-label="Main navigation">
      <a href="/">Home</a>{' · '}
      <a href="/work/">Work</a>{' · '}
      <a href="/projects/" aria-current="page">Projects</a>
    </nav>

    <header>
      <h1>Projects</h1>
    </header>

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
  </main>,
)
