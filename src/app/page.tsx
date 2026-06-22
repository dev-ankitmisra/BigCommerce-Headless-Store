import HeroBanner from "../components/home/HeroBanner";
import CategorySection from "../components/home/CategorySection";
import FeaturedProducts from "../components/home/FeaturedProducts";
// import PromoBanner from "../components/home/PromoBanner";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <CategorySection />
      <FeaturedProducts />
      {/* <PromoBanner /> */}
    </>
  );
}