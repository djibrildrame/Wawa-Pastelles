import Rouge from "../../assets/Bouteille de bissap et hibiscus rouge-2.webp";
import Blanc from "../../assets/Bouteille Wawa Pastel et hibiscus-1.webp";
import { GlassWater } from "lucide-react";

const boissons = [
  {
    image: Rouge,
    alt: "Bissap rouge",
    titre: "Bissap rouge",
    description: "Boisson rafraîchissante à base de fleurs d'hibiscus",
    couleur: "#9E2439",
    fond: "#9E2439",
  },
  {
    image: Blanc,
    alt: "Bissap blanc",
    titre: "Bissap blanc",
    description: "Boisson douce et rafraîchissante",
    couleur: "#B87525",
    fond: "#E99A16",
  },
];

const Boissons = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-12">

      {/* Titre de section */}
      <div className="mb-8 text-center">

        <span className="text-xs font-semibold uppercase tracking-[4px] text-[#B87525]">
          Une pause rafraîchissante
        </span>

        <h2 className="mt-2 font-script text-4xl font-bold text-[#54230F] md:text-5xl">
          Nos boissons maison
        </h2>

        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#E99A16]" />

      </div>

      {/* Liste des boissons */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        {boissons.map((boisson) => (
          <article
            key={boisson.titre}
            className="group relative flex min-h-[220px] items-center justify-center gap-6 overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-[#FFF8EE] via-[#FCEBD8] to-[#F5DCC4] p-6 shadow-[0_8px_25px_rgba(84,35,15,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
          >

            {/* Décoration arrière-plan */}
            <div
              className="absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-10"
              style={{ backgroundColor: boisson.fond }}
            />

            {/* Image */}
            <img
              src={boisson.image}
              alt={boisson.alt}
              className="relative z-10 h-auto w-[25%] shrink-0 object-contain drop-shadow-lg transition-transform duration-500 group-hover:scale-110 md:w-[16%]"
              loading="lazy"
            />

            {/* Informations */}
            <div className="relative z-10 flex-1">

              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/70"
                style={{ color: boisson.couleur }}
              >
                <GlassWater size={24} strokeWidth={1.7} />
              </div>

              <h3
                className="text-xl font-bold md:text-2xl"
                style={{ color: boisson.couleur }}
              >
                {boisson.titre}
              </h3>

              {/* Ligne décorative */}
              <div
                className="mt-2 h-[3px] w-12 rounded-full"
                style={{ backgroundColor: boisson.couleur }}
              />

              <p className="mt-4 text-sm leading-relaxed text-[#79543D] md:text-base">
                {boisson.description}
              </p>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
};

export default Boissons;