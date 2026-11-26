import { BrowserRouter, Routes, Route } from "react-router-dom";

// Composants
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop";

// Pages principales
import Accueil from "./pages/Accueil/Accueil";
import CarteTarifs from "./pages/Carte/CarteTarifs";
import NotreHistoire from "./pages/Histoire/NotreHistoire";
import ProjetSolidaire from "./pages/ProjetSolidaire";

// Pages secondaires
import MentionsLegales from "./pages/MentionsLegales";
import Confidentialite from "./pages/Confidentialite";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-creme font-poppins text-chocolat">
        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Accueil />} />

            <Route
              path="/carte-tarifs"
              element={<CarteTarifs />}
            />

            <Route
              path="/notre-histoire"
              element={<NotreHistoire />}
            />

            <Route
              path="/projet-solidaire"
              element={<ProjetSolidaire />}
            />

            <Route
              path="/mentions-legales"
              element={<MentionsLegales />}
            />

            <Route
              path="/confidentialite"
              element={<Confidentialite />}
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />

        <WhatsAppButton />
      </div>
    </BrowserRouter>
  );
};

export default App;