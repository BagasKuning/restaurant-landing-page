import drinkImg from "../../img/drink.webp";
import foodImg from "../../img/food.webp";

const SECTIONS = [
  {
    title: "Drinks",
    image: drinkImg,
    imageAlt: "A glass of citrus soda with ice and a dried orange slice",
    items: [
      { name: "Citrus Soda Fizz", note: "Sparkling soda, fresh lemon, dried orange", price: "25K", signature: true },
      { name: "Kopi Susu Gula Aren", note: "Espresso, fresh milk, palm sugar", price: "22K" },
      { name: "Café Latte", note: "Hot or iced", price: "25K" },
      { name: "Espresso", note: "Single origin, double shot", price: "18K" },
      { name: "Matcha Latte", note: "Hot or iced", price: "28K" },
      { name: "Lemon Tea", note: "Brewed to order", price: "18K" },
    ],
  },
  {
    title: "Food",
    image: foodImg,
    imageAlt: "Seared salmon fillet on spinach in a cream sauce",
    items: [
      { name: "Salmon in Spinach Cream", note: "Seared fillet, wilted spinach, cream sauce", price: "85K", signature: true },
      { name: "Lemon Egg Noodles", note: "Fried egg, fresh lemon, house spice", price: "55K" },
      { name: "Nasi Goreng Chill Corner", note: "With fried egg and crackers", price: "40K" },
      { name: "Avocado Toast", note: "Sourdough, poached egg", price: "38K" },
      { name: "Smoothie Bowl", note: "Seasonal fruit, granola", price: "35K" },
      { name: "Fries & Dips", note: "Garlic mayo, sambal", price: "25K" },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-teal py-20 text-paper lg:py-28">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">What's on the table</h2>
          <p className="text-paper/70">Prices in rupiah · K = thousand</p>
        </div>

        <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-10 lg:gap-16">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <img
                src={section.image}
                alt={section.imageAlt}
                width="1000"
                height="1400"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
              <h3 className="mt-8 font-display text-3xl">{section.title}</h3>
              <ul className="mt-4 divide-y divide-paper/15">
                {section.items.map((item) => (
                  <li key={item.name} className="flex items-baseline justify-between gap-6 py-4">
                    <div>
                      <p className="text-lg font-medium">
                        {item.name}
                        {item.signature && (
                          <span className="ml-2 align-middle text-xs font-normal text-citrus">Signature</span>
                        )}
                      </p>
                      <p className="text-sm text-paper/65">{item.note}</p>
                    </div>
                    <span className="font-display text-xl text-citrus">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
