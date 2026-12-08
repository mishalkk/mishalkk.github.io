
function App() {
  return (
    <main className='home-page'>
      <nav aria-label="Main navigation">
        <a href="/" aria-current="page">Home</a>

        <div className="nav-right">
          <a href="/work/">Work</a>
          <a href="/projects/">Projects</a>
        </div>
      </nav>
      <header>
        <h1>
          <span className='greeting'>Hi, I'm</span> MISHAL
        </h1>
        <div className="home-contact">
          <p>
            <a href="https://www.linkedin.com/in/mishalkizhakkamkulangara" target="_blank" rel="noreferrer">LINKEDIN</a>
            <a href="https://github.com/mishalkk" target="_blank" rel="noreferrer">GITHUB</a>
            <a href="mailto:mishalkk38@gmail.com">MISHALKK38@GMAIL.COM</a>
          </p>
          </div>
      </header>
      <div className="home-content">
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
      </div>
      <footer>
        <p>
          This site’s colors and theme are inspired by <cite>Samurai Champloo</cite> —firmly in my all-time top three anime. Consider it a little tribute.
        </p>
      </footer>
    </main>
  )
}

export default App
