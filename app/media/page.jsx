import PageHero from "@/components/PageHero";
import { topics, availableFor, IMG } from "@/components/content";
import Image from "next/image";

export default function Media() {
  return (
    <>
      <PageHero title="Beyond The Screen" img="/banner/media.webp" />
      <section className="section narrow center">
        <p className="lead">
          As a former educator, media personality, and international actor,
          Benedict brings a unique perspective to public speaking engagements.
        </p>

        <div className="beyond-grid">
          <div>
            <Image src={"/images/3.webp"} width={500} height={500} alt="img" />
          </div>
          <div>
            <Image src={"/images/11.webp"} width={500} height={500} alt="img" />
          </div>
          <div>
            <Image src={"/images/31.webp"} width={500} height={500} alt="img" />
          </div>
          <div>
            <Image src={"/images/51.webp"} width={500} height={500} alt="img" />
          </div>
        </div>
      </section>
      <section className="section dark">
        <h2 className="title center">Speaking Topics</h2>
        <div className="topics">
          {topics.map((t) => (
            <article key={t.title}>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section center">
        <h2 className="title">Available For</h2>
        <ul className="chips">
          {availableFor.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
