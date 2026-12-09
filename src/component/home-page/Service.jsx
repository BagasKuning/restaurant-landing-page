import coffeeBar from "../../img/gallery3.webp";
import { whatsappUrl } from "../../contact";

const EVENT_ENQUIRY = whatsappUrl("Halo Chill Corner, saya ingin bertanya tentang acara / catering.");

const SERVICES = [
  {
    title: "Breakfast, done slowly",
    desc: "Smoothie bowls, avocado toast and a proper cup of coffee: a slow, filling start before the day gets busy.",
  },
  {
    title: "Fresh ingredients, cooked to order",
    desc: "From the noodles to the cream sauce, every plate is made when you order it, with ingredients we buy fresh.",
  },
  {
    title: "Delivery and takeaway",
    desc: "Order through WhatsApp and pick it up on your way, or have it delivered to your door.",
  },
  {
    title: "Events and catering",
    desc: "Meetings, birthdays and small private parties. The space can be arranged for your group, and we also cater off-site.",
    link: { href: EVENT_ENQUIRY, label: "Ask about your event" },
  },
];

export default function Service() {
  return (
    <section id="services" className="container-page grid gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
      <div>
        <h2 className="font-display text-4xl font-semibold text-teal sm:text-5xl">More than a coffee stop</h2>
        <img
          src={coffeeBar}
          alt="Pour-over coffee being brewed at the coffee bar"
          width="640"
          height="427"
          loading="lazy"
          className="mt-8 hidden aspect-[4/3] w-full rounded-lg object-cover lg:block"
        />
      </div>

      <ol className="divide-y divide-teal/15 border-y border-teal/15">
        {SERVICES.map((service) => (
          <li key={service.title} className="py-7">
            <h3 className="font-display text-2xl text-teal">{service.title}</h3>
            <p className="mt-2 max-w-prose leading-relaxed text-ink/80">{service.desc}</p>
            {service.link && (
              <a
                href={service.link.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block font-medium text-teal underline decoration-cyan decoration-2 underline-offset-4 hover:decoration-teal"
              >
                {service.link.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
