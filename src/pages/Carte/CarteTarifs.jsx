import HeroCarte from './Hero';
import Prix from "./Prix";
import Sauce from "./Sauce";
import Boissons from "./Boissons";
import Disponible from './Disponible';
import Commander from "./Commander";

const CarteTarifs = () => {
  return (
    <section>
      <HeroCarte/>
      <Prix/>
      <Sauce/>
      <Boissons/>
      <Disponible/>
      <Commander/>
   
    </section>
  );
};

export default CarteTarifs;
