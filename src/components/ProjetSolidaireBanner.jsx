import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

import accessoires from "../assets/tablier.webp";
import mosquee from "../assets/mosquee.webp";

const ProjetSolidaireBanner = () => {
  return (
    <section className="w-full bg-[#F6EBDD] px-4 pb-8 md:px-8 lg:px-10">

      <Link
        to="/projet-solidaire"
        className="group relative mx-auto grid max-w-7xl overflow-hidden rounded-[24px] border-2 border-white/80 bg-gradient-to-br from-[#B34F2C] via-[#78321E] to-[#42180C] shadow-md lg:grid-cols-[30%_38%_32%]"
      >

        {/* Tasse et tablier */}
        <div className="relative h-[220px] overflow-hidden lg:h-[210px]">
          <img
            src={accessoires}
            alt="Tasse et tablier Wawa Pastelles"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Texte du projet */}
        <div className="relative flex flex-col justify-center px-6 py-6 text-white lg:px-8">

          {/* Séparateur vertical */}
          <div className="absolute left-0 top-1/2 hidden h-[65%] w-px -translate-y-1/2 bg-[#F5D5BB]/70 lg:block" />

          <h2 className="flex items-center gap-3 text-2xl font-bold leading-tight xl:text-3xl">
            Un projet solidaire

            <Heart
              size={32}
              strokeWidth={1.5}
              className="shrink-0 transition-transform duration-300 group-hover:scale-110"
            />
          </h2>

          <p className="mt-3 text-base leading-relaxed xl:text-lg">
            En achetant nos tasses et tabliers,
            vous contribuez à la construction
            d’une mosquée au Sénégal.
          </p>

        </div>

        {/* Photographie de la mosquée */}
        <div className="relative h-[220px] overflow-hidden bg-[#F5A000] lg:h-full lg:min-h-[210px] lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">

          <img
            src={mosquee}
            alt="Projet de construction d'une mosquée au Sénégal"
            className="absolute inset-0 h-full w-full object-cover lg:[clip-path:polygon(18%_0,100%_0,100%_100%,2%_100%)]"
            loading="lazy"
          />

        </div>

      </Link>

    </section>
  );
};

export default ProjetSolidaireBanner;