import PageHero from "@/components/PageHero";

const reps = [
  {
    region: "India & Asia",
    name: "Mumbai Representation",
    items: [
      "Bollywood Films",
      "OTT Projects",
      "South Indian Cinema",
      "Commercial Campaigns",
    ],
    email: "mumbai.management@benedictgarrett.com",
  },
  {
    region: "USA, UK & International",
    name: "Los Angeles, New York & London Representation",
    items: [
      "Film & Television",
      "Brand Partnerships",
      "Media Appearances",
      "International Productions",
    ],
    email: "uk.agent@benedictgarrett.com",
  },
];

export default function Contact() {
  return (
    <>
      <PageHero title="Booking & Representation" img="/banner/contact.webp" />
      <section className="section">
        <div className="reps">
          {reps.map((r) => (
            <article key={r.region}>
              <h2>{r.region}</h2>
              <h3>{r.name}</h3>
              <p>For:</p>
              <ul>
                {r.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              {r.region.toLowerCase().includes("india") ? (
                <div>
                  <p>You can contact my agents</p>
                  <p>
                    Sunil : <a href="tel:+919987328289">+91 99873 28289</a>
                  </p>
                  <p>
                    Ravi Ahuja : <a href="tel:+919930993191">+91 99309 93191</a>
                  </p>
                </div>
              ) : (
                <div>
                  <p>You can contact my agents</p>
                  <p>
                    Cindy Schoonover:{" "}
                    <a href="mailto:cindy@eristalentagency.com">
                      cindy@eristalentagency.com
                    </a>
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
        <div className="general">
          <h2>General Enquiries</h2>
          <a href="mailto:info@benedictgarrett.com">info@benedictgarrett.com</a>
        </div>
      </section>
      <section className="section dark narrow" style={{ marginBottom: "32px" }}>
        <h2 className="title center">Quick Contact Form</h2>
        {/* Opens the visitor's mail app. Swap for an API route or form service when ready. */}
        <form
          className="form"
          action="mailto:info@benedictgarrett.com"
          method="post"
          encType="text/plain"
        >
          <label>
            Name
            <input name="Name" type="text" required />
          </label>
          <label>
            Email
            <input name="Email" type="email" required />
          </label>
          <label>
            Project Type
            <input name="Project Type" type="text" />
          </label>
          <label>
            Message
            <textarea name="Message" rows="5" required />
          </label>
          <button className="btn gold" type="submit">
            Submit
          </button>
        </form>
      </section>
    </>
  );
}
