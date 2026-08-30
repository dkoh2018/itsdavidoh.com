export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <h1 className="display">
          <span className="display-line">David Oh</span>
          <span className="display-line">2026</span>
        </h1>
        <nav className="nav" aria-label="Site">
          <a className="nav-link" href="#about">
            About
          </a>
          <a className="nav-link" href="mailto:davidoh2018@gmail.com">
            Mail
          </a>
        </nav>
      </header>

      <section id="about" className="about">
        <p className="about-copy">
          I work in data engineering, with a background in finance, in Southern
          California.
        </p>
      </section>
    </main>
  );
}
