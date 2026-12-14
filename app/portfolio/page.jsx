import PageHero from "@/components/PageHero";
import movies, { IMG, films, television } from "@/components/content";

export default function Portfolio() {
  return (
    <>
      <PageHero title="Filmography" img="/banner/portfolio.webp" />
      <section className="section">
        <div className="films">
          {movies
            .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
            .map((item, idx) => (
              <article className="film" key={item.title}>
                <div className="film-img">
                  <img
                    src={item.posters}
                    alt={item.title}
                    style={{ objectPosition: item.pos }}
                  />
                </div>
                <div>
                  <h3>
                    {item.title} <span>({item.releaseDate.split("-")[0]})</span>
                  </h3>
                  <p className="rose-deep-text">{item.role}</p>
                  <p>
                    Director(s):{" "}
                    {item.director.map((name, idx) => {
                      const len = item.director.length;
                      return (
                        <span key={idx}>
                          {name}
                          {idx < len - 2 ? ", " : idx === len - 2 ? " & " : ""}
                        </span>
                      );
                    })}
                  </p>
                  <p>
                    Producer(s):{" "}
                    {item.producers.map((name, idx) => {
                      const len = item.producers.length;
                      return (
                        <span key={idx}>
                          {name}
                          {idx < len - 2 ? ", " : idx === len - 2 ? " & " : ""}
                        </span>
                      );
                    })}
                  </p>
                  <p>IMDB: {item.imdbRating}/10</p>
                </div>
                <div className="still">
                  <img src={item.snapshot} alt="" />
                </div>
              </article>
            ))}
        </div>
      </section>
      <section className="section dark center">
        <h2 className="title">Television</h2>
        <ul className="tv">
          {television.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
