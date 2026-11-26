import Image from "next/image";
import Button from "@/components/ui/button";

export default function DiscoverCoffee() {
    return(
        <section className="relative overflow-hidden bg-[#FFF9F1] px-6 py-20 md:px-16 lg:px-24">



             
<Image
  src="/coffee_blast.png"
  alt=""
  width={498}
  height={272}
  className="pointer-events-none absolute left-[-121px] top-[350px] z-0 h-[272px] w-[498px] object-contain"
/>


        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
                
            <div className="max-w-xl">
         <h2 className="font-playfair text-3xl font-bold leading-tight text-[#603809] md:text-5xl">
             Discover the best coffee
            </h2> 


                 <p className="mt-6 text-sm leading-7 text-[#707070] md:text-base">
                            
                            
                    Bean Scene is a coffee shop that provides you with quality coffee 
                            that helps boost your productivity and helps build your mood.
                            Having a cup of coffee is good, but having a cup of real coffee is greater.
                            There is no doubt that you will enjoy this coffee more than others you have
                            ever lasted.
                        </p>


                        <div className="mt-8">
                            <Button>Learn More</Button>
                        </div>
                  </div>


                  <div className="relative flex justify-center">
                    <Image src="/coffee-cup.png"
                    alt="Coffee cup made of coffee beans"
                    width={500}
                    height={400}
                    className="h-auto w-full max-w-lg object-contain"
                    />
                  </div>
            </div>
        </section>
    );
}