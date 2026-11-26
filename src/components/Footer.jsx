import { Link } from "react-router-dom";
import {
  Phone,
  MapPin,
  Clock,
  Ghost,
  Heart,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";


const Footer = () => {
  const whatsappUrl = "https://wa.me/33661111660";

  return (
    <footer className="bg-chocolat text-creme">

      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Présentation de la marque */}
          <div>
            <Link to="/">
              <img
                src="/src/assets/logo.webp"
                alt="Wawa Pastelles"
                className="mb-5 h-24 w-auto object-contain"
              />
            </Link>

            <p className="font-script text-2xl text-dore">
              Un goût et un service de qualité.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-creme/80">
              Découvrez nos pastelles gourmandes, nos boissons
              et nos desserts.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-dore">
              Navigation
            </h3>

            <ul className="space-y-4 text-sm">

              <li>
                <Link to="/" className="transition hover:text-dore">
                  Accueil
                </Link>
              </li>

              <li>
                <Link
                  to="/carte-tarifs"
                  className="transition hover:text-dore"
                >
                  Carte & Tarifs
                </Link>
              </li>

              <li>
                <Link
                  to="/notre-histoire"
                  className="transition hover:text-dore"
                >
                  Notre Histoire
                </Link>
              </li>

              <li>
                <Link
                  to="/projet-solidaire"
                  className="transition hover:text-dore"
                >
                  Projet Solidaire & Avis
                </Link>
              </li>

            </ul>
          </div>

          {/* Informations de contact */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-dore">
              Nous contacter
            </h3>

            <div className="space-y-5 text-sm">

              <a
                href="tel:+33661111660"
                className="flex items-center gap-3 transition hover:text-dore"
              >
                <Phone size={18} className="shrink-0 text-dore" />
                06 61 11 16 60
              </a>

              <div className="flex items-start gap-3">
                <MapPin size={20} className="shrink-0 text-dore" />

                <div>
                  <p>Rosny-sous-Bois (93)</p>
                  <p className="mt-1 text-xs text-creme/70">
                    Retrait sur place uniquement
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={20} className="shrink-0 text-dore" />

                <div>
                  <p>Jours de commande :</p>

                  <p className="mt-1 text-creme/80">
                    Lundi, mardi, jeudi et vendredi
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Commandes et réseaux sociaux */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-dore">
              Commandes & Réseaux
            </h3>

            <p className="mb-5 text-sm leading-relaxed text-creme/80">
              Une envie de pastelles ? Contactez-nous directement
              sur WhatsApp pour passer votre commande.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              <FaWhatsapp size={19} />
              Commander sur WhatsApp
            </a>

            <div className="mt-6">
              <a
                href="https://www.snapchat.com/add/wawa_pastelles"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm transition hover:text-dore"
              >
                <span className="rounded-full bg-yellow-300 p-2 text-black">
                  <Ghost size={21} />
                </span>

                wawa_pastelles
              </a>
            </div>
          </div>

        </div>

        {/* Projet solidaire */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 rounded-xl border border-dore/30 bg-white/5 px-5 py-5 text-center sm:flex-row">

          <Heart size={22} className="shrink-0 text-dore" />

          <p className="text-sm text-creme/90">
            Découvrez également notre engagement solidaire au Sénégal.
          </p>

          <Link
            to="/projet-solidaire"
            className="text-sm font-semibold text-dore hover:underline"
          >
            En savoir plus
          </Link>

        </div>

        {/* Bas du footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-creme/20 pt-7 text-xs text-creme/70 lg:flex-row">

          <p>
            © {new Date().getFullYear()} Wawa Pastelles.
            Tous droits réservés.
          </p>

          <div className="flex flex-wrap justify-center gap-5">

            <Link
              to="/mentions-legales"
              className="transition hover:text-dore"
            >
              Mentions légales
            </Link>

            <Link
              to="/confidentialite"
              className="transition hover:text-dore"
            >
              Politique de confidentialité
            </Link>

          </div>

          <p>
            Réalisé par{" "}
            <span className="font-semibold text-dore">
              2DK IT
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;