import { MessageCircle } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 min-h-[600px] overflow-hidden bg-[#F5DFC5] lg:min-h-[650px]">

      {/* Photographie */}
    <div className="absolute inset-0">
  <img
    src="/src/assets/Empanadas dorées, sauces et jus Wawa.png"
    alt="Pastelles et bissaps Wawa Pastelles"
    className="absolute right-0 top-0 h-full w-full object-contain object-right md:w-[80%]"
    fetchPriority="high"
  />
</div>

      {/* Dégradé crème */}
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#F5DFC5_0%,#F5DFC5_18%,rgba(245,223,197,0.95)_28%,rgba(245,223,197,0.5)_40%,transparent_58%)] md:block" />

      {/* Dégradé mobile */}
      <div className="absolute inset-0 bg-[#F5DFC5]/85 md:hidden" />

      {/* Contenu */}
      <div className="relative z-10 mx-auto flex min-h-[600px] w-full max-w-7xl items-center px-6 pb-10 pt-24 lg:min-h-[650px] lg:px-12">

        <div className="w-full max-w-[420px]">

          {/* Nom de la marque */}
          <div className="text-center">
            <h1 className="font-script text-[90px] font-bold leading-none text-[#54230F] lg:text-[125px]">
              Wawa
            </h1>

            <p className="mt-2 text-2xl font-bold uppercase tracking-[0.25em] text-[#54230F]">
              Pastelles
            </p>
          </div>

          {/* Slogan */}
          <h2 className="mt-5 text-center font-script text-4xl font-bold leading-tight text-[#54230F] lg:text-[44px]">
            « Un goût et un service
            <br />
            de qualité »
          </h2>

          <div className="mx-auto mt-4 h-1 w-40 -rotate-3 rounded-full bg-[#E99A16]" />

          {/* Description */}
          <p className="mt-6 text-base leading-relaxed text-[#302018]">
            Spécialités sénégalaises faites maison :
            pastelles, desserts et boissons rafraîchissantes,
            préparées avec soin et des ingrédients de qualité.
          </p>

          {/* WhatsApp */}
          <a
            href="https://wa.me/33661111660"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-white bg-gradient-to-b from-[#12B509] to-[#078000] px-5 py-4 font-bold text-white shadow-lg transition hover:brightness-110"
          >
            <MessageCircle size={28} />
            Commander sur WhatsApp
          </a>

        </div>
      </div>

    </section>
  );
};

export default Hero;