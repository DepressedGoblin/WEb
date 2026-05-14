import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Prototype-stage playtesting</p>
            <h1 id="hero-heading">
              Visibility and feedback, before it is too late to fix anything.
            </h1>
            <p className="lede">
              Thousands of indie games ship every year. Most never break through
              the noise. IndieGate connects developers with players who will
              actually play early builds and leave structured feedback—not a
              star rating months after release.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/submit">
                Submit a prototype
              </Link>
              <Link className="btn btn-secondary" to="/browse">
                Browse builds
              </Link>
            </div>
          </div>
          <aside className="hero-panel" aria-label="Market context">
            <p className="panel-label">Why this matters</p>
            <ul className="stat-list">
              <li>
                <span className="stat-value">3,349</span>
                <span className="stat-desc">
                  indie titles cleared roughly $500+ revenue in a recent release
                  year—amid tens of thousands of releases.
                </span>
              </li>
              <li>
                <span className="stat-value">~85%</span>
                <span className="stat-desc">
                  of indie revenue concentrated in the top tenth of earners. The
                  gap is discovery and early validation—not a shortage of games.
                </span>
              </li>
              <li>
                <span className="stat-value">3.6B</span>
                <span className="stat-desc">
                  players worldwide; spending is growing. Adventure, RPG, and
                  action continue to lead—genres indies gravitate toward.
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="platform" className="section">
        <div className="shell">
          <h2 className="section-title">The platform</h2>
          <p className="section-intro">
            No bloat. A narrow toolset focused on prototypes: showcase, discover,
            follow, and respond with feedback that developers can use in the next
            sprint.
          </p>
          <ul className="feature-grid">
            <li className="feature-card">
              <h3>Submit &amp; showcase</h3>
              <p>
                Upload a build, screenshots, and a short description. Keep the
                page honest—what stage you are in, what you need tested.
              </p>
            </li>
            <li className="feature-card">
              <h3>Browse &amp; filter</h3>
              <p>
                Genre, platform, and development stage so players can find
                something worth an hour—not another endless grid of clones.
              </p>
            </li>
            <li className="feature-card">
              <h3>Structured feedback</h3>
              <p>
                Gameplay, originality, feel—short-form prompts that produce
                comparable signal, not drive-by scores.
              </p>
            </li>
            <li className="feature-card">
              <h3>Follow projects</h3>
              <p>
                Testers follow games they care about; you grow a wishlist-ready
                audience before marketing spends a dollar.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section-split">
        <div className="shell split-grid">
          <div id="developers" className="split-card">
            <h2 className="split-title">For developers</h2>
            <p>
              Ship a vertical slice or rough prototype. Get signal while
              mechanics and pacing are still movable. Treat feedback as a
              production input—not a postmortem.
            </p>
            <ul className="split-list">
              <li>Early validation without storefront algorithms</li>
              <li>Comparable feedback across sessions</li>
              <li>Audience that opted in to unfinished work</li>
            </ul>
            <p className="split-cta">
              <Link className="btn btn-primary" to="/submit">
                Open submission form
              </Link>
            </p>
          </div>
          <div id="players" className="split-card">
            <h2 className="split-title">For players</h2>
            <p>
              Play things before they have been sanded down by committees. Your
              notes go to people who can still change the game—not into a void
              after launch.
            </p>
            <ul className="split-list">
              <li>Filter to genres and platforms you actually use</li>
              <li>Structured forms—quick to fill, useful to read</li>
              <li>Follow titles from first playtest to release</li>
            </ul>
            <p className="split-cta">
              <Link className="btn btn-secondary" to="/browse">
                Browse builds
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section id="early-access" className="section cta-band">
        <div className="shell cta-inner">
          <h2 className="cta-title">Early access</h2>
          <p className="cta-copy">
            We are building IndieGate for a closed first cohort—developers with
            playable builds and players who take notes seriously. Leave your
            email; we will reach out when the next batch opens.
          </p>
          <form
            className="waitlist"
            onSubmit={(e) => {
              e.preventDefault()
            }}
          >
            <label htmlFor="email" className="visually-hidden">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@domain.com"
              className="waitlist-input"
            />
            <button type="submit" className="btn btn-primary">
              Request invitation
            </button>
          </form>
          <p className="cta-footnote">
            No spam. One list. Prototype-focused only.
          </p>
        </div>
      </section>
    </main>
  )
}
