import { GENERAL_ENQUIRY } from "../contact";

export default function Footer() {
  return (
    <footer className="bg-teal-dark text-paper">
      <div className="container-page flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between">
        <div className="max-w-lg">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Saving you a table.</h2>
          <p className="mt-3 text-paper/75">
            Reservations, delivery orders and event questions all go through WhatsApp.
          </p>
        </div>
        <a href={GENERAL_ENQUIRY} target="_blank" rel="noreferrer" className="btn bg-citrus text-ink hover:bg-paper">
          Chat on WhatsApp
        </a>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-paper/60 sm:flex-row sm:justify-between">
          <p>© 2024 Chill Corner · Built by Dwi Bagaskara</p>
          <p>Portfolio project: menu, prices and reviews are illustrative.</p>
        </div>
      </div>
    </footer>
  );
}
