import {
  ChefHat,
  Leaf,
  CalendarDays,
  MapPin,
} from "lucide-react";

const avantages = [
  {
    icon: ChefHat,
    titre: "Fait maison",
    description: "Des recettes préparées avec soin",
  },
  {
    icon: Leaf,
    titre: "Saveurs sénégalaises",
    description: "Des inspirations de mes origines",
  },
  {
    icon: CalendarDays,
    titre: "Sur commande",
    description: "Lundi, mardi, jeudi et vendredi",
  },
  {
    icon: MapPin,
    titre: "Retrait à Rosny-sous-Bois",
    description: "Pas de livraison",
  },
];

const Avantages = () => {
  return (
    <section className="relative z-20 w-full bg-gradient-to-b from-[#EFD6B9] to-[#F6EBDD] px-4 pb-8 sm:px-6 lg:px-10">

      <div className="mx-auto max-w-7xl rounded-[30px] border-2 border-white/60 bg-[#FFF0DF] px-4 py-6 shadow-sm">

        <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:gap-y-0">

          {avantages.map((avantage, index) => {
            const Icon = avantage.icon;

            return (
              <div
                key={avantage.titre}
                className={`relative flex flex-col items-center justify-center px-4 text-center ${
                  index > 0
                    ? "lg:before:absolute lg:before:left-0 lg:before:top-1/2 lg:before:h-20 lg:before:w-px lg:before:-translate-y-1/2 lg:before:bg-[#C38C60]"
                    : ""
                }`}
              >
                <Icon
                  size={44}
                  strokeWidth={1.7}
                  className="mb-3 text-[#54230F]"
                />

                <h3 className="max-w-[230px] text-base font-bold leading-tight text-[#302018] lg:text-xl">
                  {avantage.titre}
                </h3>

                <p className="mt-2 max-w-[200px] text-sm leading-snug text-[#302018] lg:text-base">
                  {avantage.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default Avantages;