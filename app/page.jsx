import Link from "next/link";
import Poster from "@/components/Poster";
import movies, { homeImages, why } from "@/components/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-img"
          src={"/images/banner-portrait.png"}
          alt="Benedict Garrett"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <h1 className="hero-name">
            <span>
              <i>BENEDICT</i>
            </span>
            <span>
              <i>GARRETT</i>
            </span>
          </h1>
          <p className="hero-role">
            International Actor &amp; Media Personality | Public Speaker |
            Activist
          </p>
          <p className="hero-line">From London to Mumbai blockbusters.</p>
          <p className="hero-text">
            A versatile British actor known for portraying powerful antagonists,
            authority figures, period characters, and international roles across
            Bollywood, South Indian cinema, television, and global media.
          </p>
          <div className="btns">
            <a href="/benedict-garrett-cv.pdf" className="btn">
              Download CV
            </a>
            <Link href="/contact" className="btn">
              Contact for Casting
            </Link>
          </div>
        </div>
        <div className="sprockets" />
      </section>

      <section className="section">
        <h2 className="title">Featured Credits</h2>
        <div className="posters">
          {[...movies]
            .filter((f) => f.imdbRating != null)
            .sort((a, b) => b.imdbRating - a.imdbRating)
            .slice(0, 4)
            .map((f) => (
              <Poster key={f.title} {...f} />
            ))}
        </div>
        <div className="center">
          <Link href="/portfolio" className="btn gold">
            View Full Portfolio
          </Link>
        </div>
      </section>

      <section className="section dark">
        <h2 className="title">Why Benedict Garrett</h2>
        <div className="why">
          {why.map((w) => (
            <article key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="strip">
        <div className="sprockets" />
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <h2 className="title">Professional Portfolio Shoot</h2>
        </div>
        <div className="strip-grid">
          {homeImages.map((item, idx) => (
            <div className="still home-img" key={idx}>
              <img src={item} alt="" />
            </div>
          ))}
        </div>
        <div className="sprockets" />
      </section>

      <section className="quote">
        <img
          src={"/snapshots/highlight-desktop.png"}
          alt=""
          style={{ objectPosition: "top" }}
          className="highlight-desktop"
        />
        <img
          src={"/snapshots/highlight-mobile.png"}
          alt=""
          style={{ objectPosition: "bottom" }}
          className="highlight-mobile"
        />
        <blockquote>
          “Great characters aren't invented. They're understood.” <br />
          <span style={{ fontSize: "20px" }}>- Benedict Garrett</span>
        </blockquote>
      </section>
    </>
  );
}
