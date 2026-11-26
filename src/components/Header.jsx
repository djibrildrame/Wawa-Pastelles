import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const navigation = [
  { name: "Accueil", path: "/" },
  { name: "Carte & Tarifs", path: "/carte-tarifs" },
  { name: "Notre Histoire", path: "/notre-histoire" },
  { name: "Projet Solidaire & Avis", path: "/projet-solidaire" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappUrl = "https://wa.me/33661111660";

  return (
    <header className="sticky top-0 z-50 border-b border-[#B97835] bg-gradient-to-r from-[#54230F] to-[#351008] shadow-md">

      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-10">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="absolute left-5 top-1 z-50 lg:left-10"
        >
          <img
            src="/src/assets/logo.webp"
            alt="Wawa Pastelles"
            className="h-[100px] w-[100px] rounded-full object-contain drop-shadow-lg lg:h-[150px] lg:w-[150px]"
          />
        </Link>

        {/* Espace réservé au logo */}
        <div className="w-[110px] shrink-0 lg:w-[190px]" />

        {/* Navigation ordinateur */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-10">

          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-3 text-sm font-semibold transition-colors xl:text-base ${
                  isActive
                    ? "text-[#FFBC19]"
                    : "text-white hover:text-[#FFBC19]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}

                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 h-[4px] w-[120%] -translate-x-1/2 rounded-full bg-[#FFBC19]" />
                  )}
                </>
              )}
            </NavLink>
          ))}

        </nav>

        {/* Bouton WhatsApp ordinateur */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 whitespace-nowrap rounded-full border-2 border-white bg-gradient-to-b from-[#10B909] to-[#078000] px-5 py-2.5 font-semibold text-white shadow-md transition-all duration-300 hover:brightness-110 lg:flex"
        >
          <FaWhatsapp size={28} />
          WhatsApp
        </a>

        {/* Bouton menu mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-white lg:hidden"
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <nav className="border-t border-white/10 bg-[#42180C] px-6 pb-8 pt-12 lg:hidden">

          <div className="flex flex-col gap-5">

            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `border-b border-white/10 pb-4 text-base font-medium ${
                    isActive
                      ? "text-[#FFBC19]"
                      : "text-white"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            {/* Bouton WhatsApp mobile */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-3 rounded-full border-2 border-white bg-[#079600] px-6 py-3 font-semibold text-white"
            >
              <FaWhatsapp size={26} />
              WhatsApp
            </a>

          </div>

        </nav>
      )}

    </header>
  );
};

export default Header;