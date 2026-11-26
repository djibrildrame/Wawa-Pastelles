import { CalendarDays, CreditCard, MapPin } from "lucide-react";

const informations = [
  {
    icon: CalendarDays,
    titre: "Sur commande uniquement",
    description: "Lundi, Mardi, Jeudi et Vendredi",
  },
  {
    icon: CreditCard,
    titre: "Commande validée",
    description: "Après versement d’un acompte",
  },
  {
    icon: MapPin,
    titre: "Retrait à Rosny-sous-Bois",
    description: "(Pas de livraison)",
  },
];

const Informations = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-10">

      <div className="grid grid-cols-1 divide-y divide-[#B98C76]/50 rounded-3xl border border-white/60 bg-gradient-to-r from-[#FCE5D9] via-[#F8DAD2] to-[#EFCFC0] px-6 py-3 shadow-sm md:grid-cols-3 md:divide-x md:divide-y-0">

        {informations.map((information) => {
          const Icon = information.icon;

          return (
            <article
              key={information.titre}
              className="flex items-center justify-start gap-5 px-4 py-4 md:justify-center"
            >

              {/* Icône */}
              <Icon
                size={46}
                strokeWidth={1.6}
                className="shrink-0 text-[#9E3017]"
              />

              {/* Informations */}
              <div>
                <h3 className="text-sm font-bold text-[#54230F] lg:text-base">
                  {information.titre}
                </h3>

                <p className="mt-1 max-w-[220px] text-sm leading-relaxed text-[#54230F]">
                  {information.description}
                </p>
              </div>

            </article>
          );
        })}

      </div>

    </section>
  );
};

export default Informations;