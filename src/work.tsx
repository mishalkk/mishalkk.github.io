import { createRoot } from "react-dom/client";
import './App.css'

createRoot(document.getElementById('root')!).render(
    <main>
        <nav aria-label="Main navigation">
            <a href="/">Home</a>{' · '}
            <a href="/work/" aria-current="page">Work</a>{' · '}
            <a href="/projects/">Projects</a>
        </nav>

        <header>
            <h1>Work and Industry Experience</h1>
        </header>
        <article>
          <h2>Working Student — AI Development</h2>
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
          <h2>Software Engineer</h2>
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
    </main>
)
