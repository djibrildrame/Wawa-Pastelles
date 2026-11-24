import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const ProductCard = ({ image, titre, description, lien, icon: Icon }) => {
  return (
    <Link
      to={lien}
      className="group block overflow-hidden rounded-[22px] border-2 border-white/80 bg-[#FCE9D7] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Image du produit */}
      <div className="h-[190px] overflow-hidden lg:h-[220px]">
        <img
          src={image}
          alt={titre}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Informations du produit */}
      <div className="flex min-h-[100px] items-center gap-4 bg-gradient-to-r from-[#FFF0E1] to-[#F5DCC4] px-5 py-4">

        {Icon && (
          <Icon
            size={42}
            strokeWidth={1.5}
            className="shrink-0 text-[#E98A08]"
          />
        )}

        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold leading-tight text-[#302018]">
            {titre}
          </h3>

          <p className="mt-1 text-sm leading-snug text-[#302018]">
            {description}
          </p>
        </div>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F29408] text-white transition-colors group-hover:bg-[#54230F]">
          <ArrowRight size={20} />
        </span>

      </div>
    </Link>
  );
};

export default ProductCard;