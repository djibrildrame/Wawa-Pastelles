import ProductCard from "../../components/ProductCard";
import { Sandwich, CakeSlice, Soup } from "lucide-react";

import pastelles from "../../assets/pastelle.webp";
import desserts from "../../assets/charlotte.webp";
import sauces from "../../assets/sauce.webp";

const specialites = [
  {
    image: pastelles,
    titre: "Pastelles",
    description: "Thon ou viande hachée cheddar",
    lien: "/carte-tarifs",
    icon: Sandwich,
  },
  {
    image: desserts,
    titre: "Desserts",
    description: "Mini-charlottes (framboise ou chocolat)",
    lien: "/carte-tarifs",
    icon: CakeSlice,
  },
  {
    image: sauces,
    titre: "Sauces maison",
    description: "Grande sauce et sauce Boursin",
    lien: "/carte-tarifs",
    icon: Soup,
  },
];

const Specialite = () => {
  return (
    <section className="w-full bg-[#F6EBDD] px-4 pb-10 pt-4 md:px-8 lg:px-10">

      <div className="mx-auto max-w-7xl">

       <h2 className="mb-6 text-center font-script text-4xl font-bold text-[#54230F] lg:text-5xl">
  Nos spécialités
</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {specialites.map((produit) => (
            <ProductCard
              key={produit.titre}
              {...produit}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Specialite;