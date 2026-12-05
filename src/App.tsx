import './App.css'

function App() {
  return (
    <main>
      <header>
        <h1>
          <span className='greeting'>Hi, I'm</span>
          MISHAL
        </h1>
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
      <nav aria-label="Main navigation">
        <a href="/" aria-current="page">Home</a>
        {' · '}
        <a href="/work/">Work</a>
        {' · '}
        <a href="/projects/">Projects</a>
      </nav>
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
