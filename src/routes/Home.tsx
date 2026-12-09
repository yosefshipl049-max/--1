
import Header from "../common/Header";
import Types from "../components/Types";
import Deal from "../sections/Deal";
import Fastfood from "../sections/Fastfood";
import Healthy from "../sections/Healthy";
import HealthyProduct from "../sections/HealthyProduct";
import ProductShowcase from "../sections/ProductShowcase";
import Support from "../sections/Support";

export default function Home() {
  return (
    <>
      <Header />
      <div data-aos="fade-up">
        <Types />
      </div>
      <div data-aos="fade-up">
        <Deal />
      </div>
      <div data-aos="fade-up">
        <Healthy />
      </div>
      <div data-aos="fade-up">
        <HealthyProduct />
      </div>
      <div data-aos="fade-up">
        <Fastfood />
      </div>
      <div data-aos="fade-up">
        <Support />
      </div>
      <div data-aos="fade-up">
        <ProductShowcase />
      </div>
    </>
  );
}
