import PastelleThon from "../../assets/pastellesthon.png";
import Cheddar from "../../assets/cheddar.webp";
import Charlotte from "../../assets/charlotte.webp";
import Fraise from "../../assets/fraise.webp";

import { Fish, Sandwich, CakeSlice, Cake } from "lucide-react";

const produits = [
  {
    image: PastelleThon,
    titre: "Pastelles Thon",
    tarifs: [
      { quantite: "20 pastelles", prix: "14 €" },
      { quantite: "40 pastelles", prix: "28 €" },
      { quantite: "100 pastelles", prix: "70 €" },
    ],
    icon: Fish,
  },
  {
    image: Cheddar,
    titre: "Pastelles Viande hachée Cheddar",
    tarifs: [
      { quantite: "20 pastelles", prix: "14 €" },
      { quantite: "40 pastelles", prix: "28 €" },
      { quantite: "100 pastelles", prix: "70 €" },
    ],
    icon: Sandwich,
  },
  {
    image: Charlotte,
    titre: "Mini-Charlotte",
    soustitre: "(Framboise ou Chocolat)",
    tarifs: [
      { quantite: "L'unité", prix: "6 €" },
    ],
    icon: CakeSlice,
  },
  {
    image: Fraise,
    titre: "Charlotte à partager",
    tarifs: [
      { quantite: "Format unique", prix: "10 €" },
    ],
    icon: Cake,
  },
];

const Prix = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">

      {/* Titre de section */}
      <div className="mb-10 text-center">
        <span className="text-xs font-semibold uppercase tracking-[4px] text-[#B87525]">
          Fait maison avec passion
        </span>

        <h2 className="mt-2 font-script text-4xl font-bold text-[#54230F] md:text-5xl">
          Nos spécialités
        </h2>

        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#E99A16]" />
      </div>

      {/* Liste des produits */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {produits.map((produit) => {
          const Icon = produit.icon;

          return (
            <article
              key={produit.titre}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-[#FFF8EE] via-[#FCEBD8] to-[#F5DCC4] shadow-[0_8px_25px_rgba(84,35,15,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(84,35,15,0.16)] sm:flex-row"
            >

              {/* Image */}
              <div className="relative w-full shrink-0 overflow-hidden border-b-4 border-[#E99A16] sm:w-[43%] sm:rounded-r-[35%] sm:border-b-0 sm:border-r-4">

                <img
                  src={produit.image}
                  alt={produit.titre}
                  className="h-[225px] w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-full sm:min-h-[225px]"
                  loading="lazy"
                />

              </div>

              {/* Informations */}
              <div className="relative flex min-w-0 flex-1 flex-col justify-center p-5 md:p-6">

                {/* Titre et icône */}
                <div className="flex items-center justify-between gap-2">

                  <h3 className="text-lg font-bold leading-tight text-[#54230F] md:text-xl">
                    {produit.titre}
                  </h3>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E99A16] to-[#A33C16] text-white shadow-md md:h-12 md:w-12">

                    <Icon size={24} strokeWidth={1.7} />

                  </div>

                </div>

                {/* Ligne décorative */}
                <div className="mt-3 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#E99A16] to-transparent" />

                {/* Sous-titre facultatif */}
                {produit.soustitre && (
                  <p className="mt-2 text-sm italic text-[#95664C]">
                    {produit.soustitre}
                  </p>
                )}

                {/* Tarifs */}
                <div className="mt-5 flex flex-col gap-3">

                  {produit.tarifs.map((tarif) => (
                    <div
                      key={tarif.quantite}
                      className="flex items-center gap-2"
                    >

                      <p className="text-sm font-medium text-[#54230F]">
                        {tarif.quantite}
                      </p>

                      <span className="flex-1 border-b border-dotted border-[#C9A487]" />

                      <strong className="min-w-[65px] whitespace-nowrap rounded-full bg-gradient-to-r from-[#B85D24] to-[#78300E] px-3 py-1.5 text-center text-sm text-white shadow-sm md:text-base">
                        {tarif.prix}
                      </strong>

                    </div>
                  ))}

                </div>

              </div>

            </article>
          );
        })}

      </div>

    </section>
  );
};

export default Prix;