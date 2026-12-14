import { IMG } from "./content";

export default function Poster(item) {
  console.log(item);
  return (
    <figure className="poster">
      <img src={item.snapshot} alt={item.title} />
    </figure>
  );
}
