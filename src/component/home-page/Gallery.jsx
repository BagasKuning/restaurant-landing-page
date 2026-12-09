import gallery1 from "../../img/gallery1.webp";
import gallery2 from "../../img/gallery2.webp";
import gallery4 from "../../img/gallery4.webp";
import gallery5 from "../../img/gallery5.webp";
import gallery7 from "../../img/gallery7.webp";

// The first photo is the only portrait one, so it takes the tall slot.
const PHOTOS = [
  { src: gallery1, alt: "Dining room under a glass roof with hanging plants", w: 1100, h: 1467, span: "col-span-2 row-span-2" },
  { src: gallery2, alt: "Friends sharing dinner at a long wooden table", w: 640, h: 423 },
  { src: gallery4, alt: "Guests gathering on the terrace under a canopy", w: 640, h: 427 },
  { src: gallery5, alt: "A table set with wine and flowers for a private dinner", w: 640, h: 493 },
  { src: gallery7, alt: "Guests relaxing on the garden lounge", w: 640, h: 457 },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl font-semibold text-teal sm:text-5xl">Memories in frames</h2>
          <p className="mt-4 leading-relaxed text-ink/80">
            Long dinners, weekend catch-ups and quiet afternoons. A few moments from our tables.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 lg:auto-rows-[260px]">
          {PHOTOS.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.w}
              height={photo.h}
              loading="lazy"
              className={`h-full w-full rounded-lg object-cover ${photo.span ?? ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
