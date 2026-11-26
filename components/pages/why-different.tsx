import Image from "next/image";
import Button from "@/components/ui/button";

const features = [
  {
    icon: "☕",
    title: "Supreme Beans",
    description: "Beans that provide great taste",
  },
  {
    icon: "🏆",
    title: "High Quality",
    description: "We provide the highest quality",
  },
  {
    icon: "♨",
    title: "Extraordinary",
    description: "Coffee like you have never tasted",
  },
  {
    icon: "💰",
    title: "Affordable Price",
    description: "Our coffee prices are easy to afford",
  },
];

export default function WhyDifferent() {
  return (
    <section className="relative overflow-hidden bg-[#FFF9F1] px-6 py-20 md:px-16 lg:px-24">

        <Image src="/coffee_blast1.png"
        alt=""
        width={478}
        height={261}
        className="pointer-events-none absolute right-0 top-0 z-0 h-auto w-[478px] rotate-180"
        />

    <div className="relative z-10 mx-auto max-w-7xl">

        
        <div className="text-center">
          <h2 className="font-playfair text-3xl font-bold text-[#603809] md:text-5xl">
            Why are we different?
          </h2>

          <p className="mt-4 text-sm text-[#707070] md:text-base">
            We don&apos;t just make your coffee, we make your day!
          </p>
        </div>

        
        <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex min-h-[284px] flex-col items-center border border-[#F9C06A] bg-[#FFF2E2] px-5 py-10 text-center transition-colors duration-300 hover:bg-[#FFEED8]"
            >
              
              <div className="flex h-16 items-center justify-center text-5xl text-[#603809]">
                {feature.icon}
              </div>

              
              <h3 className="mt-6 font-playfair text-xl font-bold text-[#603809]">
                {feature.title}
              </h3>

            
              <p className="mt-4 max-w-[190px] text-sm leading-6 text-[#707070]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

       
        <div className="mt-12 text-center">
          <p className="font-playfair text-lg text-[#707070]">
            Great ideas start with great coffee.
          </p>

          <h3 className="mt-2 font-playfair text-2xl font-bold text-[#603809]">
            Get started today.
          </h3>

          <div className="mt-6 flex justify-center">
            <Button>Join Us</Button>
          </div>
        </div>

      </div>
    </section>
  );
}
