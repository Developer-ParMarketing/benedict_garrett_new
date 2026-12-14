import PageHero from "@/components/PageHero";
import { IMG } from "@/components/content";

const chapters = [
  {
    n: "Chapter One",
    t: "The Educator",
    pos: "40% 20%",
    p: [
      "Before entering the entertainment industry, Benedict worked as a qualified secondary school teacher in London and later became Head of PSHE.",
      "Leading classrooms in East London demanded confidence, adaptability, emotional intelligence, and communication skills that now translate naturally onto the screen.",
    ],
    img: "/images/38.webp",
  },
  {
    n: "Chapter Two",
    t: "The Media Personality",
    pos: "60% 35%",
    p: [
      "A highly publicized transition from education into the media world introduced Benedict to audiences across the United Kingdom.",
      "His appearances on Big Brother UK, television debates, live events, and stage productions helped him develop the confidence and composure required to perform under pressure.",
    ],
    img: "/images/50.webp",
  },
  {
    n: "Chapter Three",
    t: "The Actor",
    pos: "50% 50%",
    p: [
      "Today, Benedict is a recognized British actor working across Indian cinema and international productions.",
      "Based in Mumbai while working globally, he continues to collaborate with leading directors, production houses, and actors across multiple industries.",
    ],
    img: "/images/26.webp",
  },
];

export default function About() {
  return (
    <>
      <PageHero title="About Benedict Garrett" img="/banner/about.webp" />
      <section className="section narrow center">
        <h2 className="title">Three Careers. One Story.</h2>
        <p className="lead">
          Most actors spend their lives learning how people think.
        </p>
        <p>
          Benedict Garrett spent years doing exactly that before becoming an
          actor.
        </p>
        <p>
          His journey spans education, media, and international cinema—three
          worlds that continue to shape the depth and authenticity of his
          performances.
        </p>
      </section>
      {chapters.map((c, i) => (
        <section key={c.n} className={`chapter ${i % 2 ? "flip" : ""}`}>
          <div className="frame about-img">
            <img src={c.img} alt={c.t} style={{ objectPosition: "top" }} />
          </div>
          <div className="chapter-text">
            <h2>
              <small>{c.n}:</small>
              {c.t}
            </h2>
            {c.p.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
