import Banner from "@/components/pages/main/components/banner";
import DiscoverCoffee from "@/components/pages/discover-coffee";
import CoffeeMenu from "@/components/pages/coffee-menu";
import WhyDifferent from "@/components/pages/why-different";
import AmazingMorning from "@/components/pages/amazing-morning";
import Testimonials from "@/components/pages/Testimonials";
import Subscribe from "@/components/pages/Subscribe";
import Footer from "@/components/pages/footer";

export default function Home() {
  return (
    <div className="w-full">
      <Banner />
      <DiscoverCoffee />
      <CoffeeMenu />
      <WhyDifferent />
      <AmazingMorning />
      <Testimonials />
      <Subscribe />
      <Footer/>

    </div>
  );
}
