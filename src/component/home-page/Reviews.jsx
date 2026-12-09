// Sample reviews: this is a portfolio concept site, so the guests are fictional.
// The section intro and the footer both say so, to avoid passing them off as real.
const REVIEWS = [
  {
    name: "Rina A.",
    visit: "Weekend brunch",
    quote:
      "The salmon in spinach cream is the reason I keep coming back. Came for brunch, stayed until the afternoon and nobody rushed us out.",
  },
  {
    name: "Dimas P.",
    visit: "Team dinner",
    quote:
      "Booked the corner tables for twelve people through WhatsApp. Food came out together and the kopi susu gula aren was a hit.",
  },
  {
    name: "Sari M.",
    visit: "Afternoon coffee",
    quote: "Quiet enough to work, the citrus soda is properly refreshing, and the staff remember your order.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="container-page py-20 lg:py-28">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2 className="font-display text-4xl font-semibold text-teal sm:text-5xl">What guests say</h2>
        <p className="text-ink/60">Sample reviews for this concept site</p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {REVIEWS.map((review) => (
          <figure key={review.name} className="flex flex-col justify-between rounded-lg border border-teal/15 bg-white/60 p-7">
            <blockquote className="font-display text-xl leading-relaxed text-ink">“{review.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal font-display text-lg text-paper"
              >
                {review.name.charAt(0)}
              </span>
              <div>
                <p className="font-medium">{review.name}</p>
                <p className="text-sm text-ink/60">{review.visit}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
