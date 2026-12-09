import bagas from "../../img/review-bagas.webp";

// Only reviews that link to a public source are shown.
const REVIEWS = [
  {
    name: "Dwi Bagaskara",
    photo: bagas,
    quote:
      "Snacking here is satisfying, from savory to sweet, everything is delicious. For those who love to snack, I highly recommend trying it out! The variety of snacks is unique and super tasty.",
    source: "https://vt.tiktok.com/ZSYjEb1jL/",
  },
  {
    name: "Mursid",
    quote: "That's great, wellllll.",
    source: "https://vt.tiktok.com/ZSYjoddbw/",
  },
];

function Avatar({ name, photo }) {
  if (photo) {
    return <img src={photo} alt="" width="56" height="56" loading="lazy" className="h-14 w-14 rounded-full object-cover" />;
  }
  return (
    <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-teal font-display text-xl text-paper">
      {name.charAt(0)}
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="container-page py-20 lg:py-28">
      <h2 className="font-display text-4xl font-semibold text-teal sm:text-5xl">What guests say</h2>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {REVIEWS.map((review) => (
          <figure key={review.name} className="flex flex-col justify-between rounded-lg border border-teal/15 bg-white/60 p-7 sm:p-9">
            <blockquote className="font-display text-xl leading-relaxed text-ink sm:text-2xl">
              “{review.quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <Avatar name={review.name} photo={review.photo} />
              <div>
                <p className="font-medium">{review.name}</p>
                <a
                  href={review.source}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal"
                >
                  Watch the review on TikTok
                </a>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
