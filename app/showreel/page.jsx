import PageHero from "@/components/PageHero";
import SinglePlayback from "@/components/SinglePlayback";
import { highlights } from "@/components/content";

const adVideos = [
  "O138jELsTBA",
  "GpVj1KoZ58g",
  "yiAqJLPG330",
  "HOxX2GpDphw",
  "ef7yNe6O0ZU",
  "eNWHkl1O4Ec",
];

export default function Showreel() {
  return (
    <>
      <PageHero title="Showreel" img="/banner/showreel.webp" />
      <section className="section narrow">
        <div className="screen">
          <video
            controls
            poster={"/showreel/showreel-poster.png"}
            preload="none"
          >
            <source src="/showreel/showreel1.mp4" type="video/mp4" />
          </video>
        </div>
        <h2 className="title center">Casting Highlights</h2>
        <ul className="chips">
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className="center">
          <a href="/benedict-garrett-cv.pdf" className="btn gold">
            Download Acting CV
          </a>
        </div>
      </section>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px" }}>
        <h2 className="title" style={{ textAlign: "center" }}>
          Ad Shoots
        </h2>
        <div className="ads-grid">
          {adVideos.map((id) => (
            <div key={id}>
              <iframe
                className="youtube-player"
                src={`https://www.youtube.com/embed/${id}?enablejsapi=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ))}
        </div>
      </div>

      <SinglePlayback />
    </>
  );
}
