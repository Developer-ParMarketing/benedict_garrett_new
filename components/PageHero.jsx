export default function PageHero({ title, img }) {
  return (
    <section className="pagehero">
      <img src={img} alt="banner-img" />
      <h1>{title}</h1>
    </section>
  );
}
