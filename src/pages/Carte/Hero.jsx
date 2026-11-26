const Hero = () => {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#F5DFC5]">

      {/* Photographie */}
      <div className="absolute inset-0">
        <img
          src="/src/assets/herocarte.webp"
          alt="Pastelles et bissaps Wawa Pastelles"
          className="absolute right-0 top-0 h-full w-full object-cover object-right md:w-[80%]"
          fetchPriority="high"
        />
      </div>

      {/* Dégradé crème */}
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#F5DFC5_0%,#F5DFC5_18%,rgba(245,223,197,0.95)_28%,rgba(245,223,197,0.5)_40%,transparent_58%)] md:block" />

      {/* Dégradé mobile */}
      <div className="absolute inset-0 bg-[#F5DFC5]/85 md:hidden" />

      {/* Contenu */}
      <div className="relative z-10 mx-auto flex min-h-[280px] w-full max-w-7xl items-center px-6 pb-6 pt-12 md:min-h-[320px] lg:min-h-[350px] lg:px-12">

        <div className="w-full max-w-[550px]">

          {/* Titre */}
          <div className="text-center">
            <h1 className="whitespace-nowrap font-script text-[clamp(30px,8vw,48px)] font-bold leading-none text-[#54230F] md:text-[65px] lg:text-[80px]">
              Carte & Tarifs
            </h1>
          </div>

          {/* Slogan */}
          <h2 className="mt-4 text-center font-script text-2xl font-bold leading-tight text-[#54230F] md:text-3xl lg:text-[36px]">
            Un goût et un service de qualité
          </h2>

          {/* Trait doré */}
          <div className="mx-auto mt-4 h-1 w-40 -rotate-3 rounded-full bg-[#E99A16]" />

        </div>
      </div>

    </section>
  );
};

export default Hero;