import bestSeller from "../../img/best-seller.webp";
import { whatsappUrl } from "../../contact";

const RESERVE = whatsappUrl("Halo Chill Corner, saya ingin reservasi meja untuk ... orang pada tanggal ...");

export default function Hero() {
  return (
    <section id="top" className="container-page grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:pb-24 lg:pt-16">
      <div>
        <p className="font-medium text-teal">Café &amp; restaurant · Tebing Tinggi</p>
        <h1 className="mt-3 font-display text-5xl font-semibold leading-[1.05] text-teal sm:text-6xl lg:text-7xl">
          Slow afternoons, good coffee, plates worth staying for.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
          Chill Corner is where you come to sit a little longer: a cup from the coffee bar,
          something warm from the kitchen, and a table that is yours for as long as you like.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={RESERVE} target="_blank" rel="noreferrer" className="btn-primary">
            Reserve a table
          </a>
          <a href="#menu" className="btn-ghost">
            See the menu
          </a>
        </div>
      </div>

      <figure className="relative">
        <img
          src={bestSeller}
          alt="Lemon egg noodles topped with a fried egg, served on a teal table"
          width="1800"
          height="1200"
          fetchpriority="high"
          className="aspect-[4/3] w-full rounded-lg object-cover lg:aspect-[5/4]"
        />
        <figcaption className="mt-3 rounded-lg bg-teal p-5 text-paper sm:absolute sm:bottom-4 sm:left-4 sm:mt-0 sm:max-w-[16rem]">
          <span className="text-sm text-paper/70">Our best seller</span>
          <span className="mt-1 flex items-baseline justify-between gap-4">
            <span className="font-display text-2xl">Lemon Egg Noodles</span>
            <span className="font-display text-2xl text-citrus">55K</span>
          </span>
          <span className="mt-2 block text-sm leading-relaxed text-paper/80">
            Springy noodles, a soft fried egg, fresh lemon and our house spice mix.
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
