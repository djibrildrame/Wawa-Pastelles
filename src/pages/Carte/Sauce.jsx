import Tomate from "../../assets/Bol de sauce tomate rustique.webp";
import Boursin from "../../assets/Ramequin de fromage frais aux fines herbes.webp";

import { Soup } from "lucide-react";

const sauces = [
  {
    image: Tomate,
    titre: "Sauce Tomate",
    prix: "2 €",
  },
  {
    image: Boursin,
    titre: "Sauce Boursin",
    prix: "2,50 €",
  },
];

const Sauce = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-12">

      {/* Titre de section */}
      <div className="mb-8 text-center">

        <span className="text-xs font-semibold uppercase tracking-[4px] text-[#B87525]">
          Pour accompagner vos pastelles
        </span>

        <h2 className="mt-2 font-script text-4xl font-bold text-[#54230F] md:text-5xl">
          Nos sauces maison
        </h2>

        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#E99A16]" />

      </div>

      {/* Liste des sauces */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        {sauces.map((sauce) => (
          <article
            key={sauce.titre}
            className="group relative flex items-center overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-[#FFF8EE] to-[#F5DCC4] p-4 shadow-[0_8px_25px_rgba(84,35,15,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
          >

            {/* Décoration arrière-plan */}
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[25px] border-[#E99A16]/10" />

            {/* Image */}
            <div className="relative flex w-[45%] shrink-0 items-center justify-center">

              {/* Cercle décoratif */}
              <div className="absolute h-28 w-28 rounded-full bg-gradient-to-br from-[#E99A16]/30 to-[#E99A16]/5 md:h-36 md:w-36" />

              <img
                src={sauce.image}
                alt={sauce.titre}
                className="relative z-10 h-[130px] w-full object-contain drop-shadow-lg transition-transform duration-500 group-hover:scale-110 md:h-[150px]"
                loading="lazy"
              />

            </div>

            {/* Informations */}
            <div className="relative z-10 flex-1 p-3">

              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#E99A16]/15">

                <Soup
                  size={24}
                  className="text-[#B87525]"
                />

              </div>

              <h3 className="text-lg font-bold text-[#54230F] md:text-2xl">
                {sauce.titre}
              </h3>

              {/* Ligne décorative */}
              <div className="mt-2 h-[3px] w-12 rounded-full bg-gradient-to-r from-[#E99A16] to-transparent" />

              {/* Prix */}
              <div className="mt-4 inline-flex rounded-full bg-gradient-to-r from-[#B85D24] to-[#78300E] px-5 py-2 text-lg font-bold text-white shadow-md">
                {sauce.prix}
              </div>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
};

export default Sauce;