import bissapRouge from "../assets/bissaprouge.webp";
import bissapBlanc from "../assets/bissapblanc.webp";

const boissons = [
  {
    nom: "Bissap rouge",
    image: bissapRouge,
    couleur: "bg-gradient-to-r from-[#79051F] to-[#AD0732]",
    description:
      "Boisson rafraîchissante à base de fleurs d’hibiscus.",
  },
  {
    nom: "Bissap blanc",
    image: bissapBlanc,
    couleur: "bg-gradient-to-r from-[#B87500] to-[#DE9200]",
    description:
      "Boisson douce et parfumée, très appréciée.",
  },
];

const Boissons = () => {
  return (
    <section className="w-full bg-[#F6EBDD] px-4 py-4 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center rounded-[24px] border-2 border-white/80 bg-gradient-to-r from-[#F5C19B] via-[#FCE9D7] to-[#E9BEA0] px-4 lg:grid-cols-[22%_39%_39%]">

        {/* Titre principal */}
        <div className="py-6 text-center">
          <h2 className="-rotate-6 font-script text-4xl font-bold leading-tight text-[#54230F] xl:text-5xl">
            Nos boissons
            <span className="block">maison</span>
          </h2>

          <div className="mx-auto mt-4 h-[3px] w-32 -rotate-6 rounded-full bg-[#E99A16]" />
        </div>

        {/* Produits */}
        {boissons.map((boisson, index) => (
          <article
            key={boisson.nom}
            className={`grid grid-cols-[46%_54%] items-center py-3 ${
              index === 1
                ? "border-t border-[#B98259]/60 lg:border-l lg:border-t-0"
                : ""
            }`}
          >
            {/* Photographie */}
            <div className="flex h-[220px] items-center justify-center">
              <img
                src={boisson.image}
                alt={boisson.nom}
                className={`h-full w-full object-contain ${
                  index === 0 ? "scale-125" : ""
                }`}
                loading="lazy"
              />
            </div>

            {/* Informations */}
            <div className="relative z-10 px-3">
              <h3
                className={`${boisson.couleur} inline-block rounded-full px-5 py-1.5 text-base font-bold text-white xl:text-lg`}
              >
                {boisson.nom}
              </h3>

              <p className="mt-3 max-w-[210px] text-sm leading-relaxed text-[#302018] xl:text-base">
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