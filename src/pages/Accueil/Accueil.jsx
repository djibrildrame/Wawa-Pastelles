import Hero from "./Hero"
import Avantages from "../../components/Avantages";
import Boissons from "../../components/Boissons";
import Specialite from "./Specialite";
import ProjetSolidaireBanner from "../../components/ProjetSolidaireBanner";

const Accueil = () => {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center ">

      <Hero/>
      <Avantages/>
      <Boissons/>
      <Specialite/>
      <ProjetSolidaireBanner />

   
    </section>
  );
};

export default Accueil;
