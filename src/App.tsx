import './App.css'

function App() {
  return (
    <main>
      <header>
        <h1>Mishal Kizhakkam Kulangara</h1>
        <p>Software Engineer</p>
        <p>
          Based in Germany ·{' '}
          <a
            href="https://www.linkedin.com/in/mishalkizhakkamkulangara"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>{' '}
          ·{' '}
          <a href="https://github.com/mishalkk" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
      </header>

      <section>
        <h2>A bit about me</h2>
        <p>
          I&apos;m a software engineer with more than three years of experience
          building Python backends, cloud infrastructure, and applied AI
          projects. I enjoy taking on tricky technical problems and turning
          them into useful things people can actually use.
        </p>
        <p>
          My interest in technology started with video games, especially games
          that made me think my way through a problem. Eventually I started
          fixing bugs that got in the way of playing them, and that curiosity
          turned into a computer science degree and a career in software.
          Building something from scratch is much more fun to me than just
          studying how to break it. Software engineering still feels a lot like
          solving a good puzzle.
        </p>
      </section>

      <section>
        <h2>What I&apos;ve been working on</h2>

        <article>
          <h3>Working Student — AI Development</h3>
          <p>
            <strong>Körber</strong> · Berlin, Germany · October 2024 – October
            2026
          </p>
          <ul>
            <li>
              Built a reusable Azure deployment setup with Terraform and
              Terragrunt, saving developers an estimated two or more days of
              setup time.
            </li>
            <li>
              Contributed backend features and React components to an AI tool
              for finding test cases and generating test instructions.
            </li>
            <li>
              Built a Django and React dashboard for monitoring equipment energy
              use and generating reports.
            </li>
            <li>
              Built Databricks pipelines to prepare equipment data for
              classification.
            </li>
            <li>
              Used SHAP and LIME to interpret model predictions and support
              equipment troubleshooting.
            </li>
          </ul>
        </article>

        <article>
          <h3>Software Engineer</h3>
          <p>
            <strong>Sinergia Media Labs</strong> · Kochi, Kerala, India ·
            October 2021 – September 2023
          </p>
          <ul>
            <li>
              Led backend and REST API work across three client projects at the
              same time, mainly using Python, Django, PostgreSQL, and MySQL.
            </li>
            <li>
              Built the backend for a React dashboard that monitored
              manufacturing equipment across multiple countries.
            </li>
            <li>
              Used complex SQL and Celery background jobs to shape machine data
              for regional reports, while working closely with the frontend
              developer on Django REST Framework APIs.
            </li>
            <li>
              Helped build a computer-vision tool for checking protective
              equipment compliance. The tool was adopted and later expanded.
            </li>
            <li>
              Added a chatbot to a client web app to handle common inquiries
              and reduce routine customer-support requests.
            </li>
            <li>
              Wrote PyTest unit tests and improved the performance and
              maintainability of legacy code. I started as an intern and was
              promoted to a full-time Software Engineer.
            </li>
          </ul>
        </article>
      </section>

      <section>
        <h2>Education</h2>
        <article>
          <h3>M.Sc. in Digital Engineering</h3>
          <p>
            Otto von Guericke University Magdeburg · October 2023 – expected
            October 2027
          </p>
        </article>
        <article>
          <h3>B.Tech. in Computer Science and Engineering</h3>
          <p>
            TKM Institute of Technology · June 2017 – March 2021
          </p>
        </article>
      </section>

      <section>
        <h2>Things I work with</h2>
        <ul>
          <li>
            <strong>Languages:</strong> Python, SQL, JavaScript, and C#
            (foundational knowledge).
          </li>
          <li>
            <strong>Backend &amp; web:</strong> Django, Django REST Framework,
            FastAPI, Flask, Streamlit, REST APIs, Celery, HTML, CSS, and React
            (fundamentals).
          </li>
          <li>
            <strong>Data:</strong> PostgreSQL, MySQL, SQL Server, Databricks,
            MLflow, data preprocessing, and complex SQL queries.
          </li>
          <li>
            <strong>Cloud &amp; DevOps:</strong> Azure, AWS, Docker, Terraform,
            Terragrunt, GitHub Actions, Azure Web Apps, Azure Container
            Registry, and CI/CD.
          </li>
          <li>
            <strong>AI &amp; machine learning:</strong> semantic search, vector
            embeddings, anomaly detection, computer vision, YOLO, explainable
            AI, SHAP, and model evaluation.
          </li>
          <li>
            <strong>Tools:</strong> PyTest, Git, Swagger, GitHub Copilot, VS
            Code, PyCharm, Grafana, Jira, and n8n.
          </li>
          <li>
            <strong>Operating systems:</strong> Linux (Ubuntu) and Windows.
          </li>
          <li>
            <strong>Languages I speak:</strong> fluent English and beginner
            German.
          </li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        <article>
          <h3>Cross-Domain Anomaly Detection</h3>
          <p>
            Compared ten unsupervised anomaly-detection methods using
            healthcare, finance, cybersecurity, and environmental datasets. I
            handled the preprocessing, feature engineering, exploratory
            analysis, and evaluation with precision, recall, F1 score, and
            AUC-ROC.
          </p>
        </article>
        <article>
          <h3>Bias Mitigation in AI-Driven HR Systems</h3>
          <p>
            Looked into bias in recruitment and performance-evaluation models
            with Graph Neural Networks to capture relationships between
            applicant profiles. I explored fairness metrics and mitigation
            approaches, including the trade-off between accuracy and fairness.
          </p>
        </article>
        <article>
          <h3>Phishing Website Detection</h3>
          <p>
            Built a Python and Django app that uses a Random Forest model to
            classify websites, with model inference wired into the application
            flow.
          </p>
        </article>
      </section>

      <section>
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
      {/* <footer>
        <p>
          Design inspired by <a href="https://lynnandtonic.com/">Lynn &amp; Tonic</a>.
        </p>
      </footer> */}
    </main>
  )
}

export default App
