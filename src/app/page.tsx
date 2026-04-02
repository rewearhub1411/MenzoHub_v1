import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import TrendingProducts from "@/components/TrendingProducts";
import OffersBanner from "@/components/OffersBanner";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import InstagramShop from "@/components/InstagramShop";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <Hero />
      <WhyChooseUs />
      <Categories />
      <TrendingProducts />
      <OffersBanner />
      <Testimonials />
      <InstagramShop />
      <WhatsAppButton />
    </div>
  );
}
