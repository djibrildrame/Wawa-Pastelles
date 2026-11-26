import { FaWhatsapp } from "react-icons/fa";

const Commander = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-12">

      <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-3xl border border-[#783B20] bg-gradient-to-r from-[#54230F] via-[#693018] to-[#3D190C] px-6 py-7 shadow-lg lg:flex-row lg:gap-8 lg:px-10">

        {/* Décoration arrière-plan */}
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border-[30px] border-white/5" />

        {/* Logo WhatsApp */}
        <div className="flex shrink-0 items-center justify-center lg:border-r lg:border-white/30 lg:pr-8">

          <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-[#25D366] shadow-lg">

            <FaWhatsapp className="text-5xl text-white" />

          </div>

        </div>

        {/* Texte */}
        <div className="relative flex-1 text-center lg:text-left">

          <h3 className="text-lg font-semibold text-white md:text-xl">
            Pour commander, contactez directement
          </h3>

          <h2 className="mt-1 text-2xl font-bold text-[#FFCC32] md:text-3xl">
            Wawa Pastelles sur WhatsApp !
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-white/85 md:text-base">
            Choisissez vos produits, vos quantités, la date et le montant.
          </p>

        </div>

        {/* Bouton WhatsApp */}
        <a
          href="https://wa.me/33661111660"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex shrink-0 items-center justify-center gap-3 rounded-full border-2 border-white bg-gradient-to-r from-[#25D366] to-[#128C3E] px-6 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(37,211,102,0.4)]"
        >

          <FaWhatsapp className="text-4xl transition-transform duration-300 group-hover:rotate-12" />

          <span className="text-center text-base leading-tight">
            Contacter
            <br />
            sur WhatsApp
          </span>

        </a>

      </div>

    </section>
  );
};

export default Commander;