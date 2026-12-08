import './App.css'

function App() {
  return (
    <main className='home-page'>
      <header>
        <h1>
          <span className='greeting'>Hi, I'm</span>
          MISHAL
        </h1>
        <p>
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
        <p>mishalkk38@gmail.com</p>
      </header>
      <nav aria-label="Main navigation">
        <a href="/" aria-current="page">Home</a>
        {' · '}
        <a href="/work/">Work</a>
        {' · '}
        <a href="/projects/">Projects</a>
      </nav>
      <section className="introduction">
        <h2>A bit about me</h2>
        <p>
          I’m an older Gen Z who grew up with Courage the Cowardly Dog,
          Samurai Jack, The Lord of the Rings, and GTA—you name it.
        </p>
        <p>
          Sci-fi movies and video games sparked my interest in technology.
          Eventually, I started fixing bugs that got in the way of playing
          video games, and that curiosity led to a computer science degree and
          a career in software. I’ve always found building something from
          scratch more fun than figuring out how to break it. Writing software
          still feels a lot like solving a good puzzle.
        </p>
        <p>
          These days, I work as a software engineer, building Python backends,
          cloud infrastructure, and applied AI projects. I enjoy working
          through tricky problems and making things that people can actually use.
        </p>
        <p>
          But we don’t have to talk about software. Favourite video games,
          music and artists, films and TV, nerdy science stuff, philosophy,
          fantasy and detective novels—I’m happy to talk about anything and
          everything we know about or would like to know about.
        </p>
        <p>
          This site is home to the different things I’m into. Have a look
          around—there’s more to explore on the other pages.
        </p>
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
