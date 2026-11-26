
import Image from "next/image";
import Button from "@/components/ui/button";

export default function AmazingMorning() {
  return (
    <section className="relative min-h-[480px] overflow-hidden px-6 py-16 md:px-16 md:py-20 lg:px-24">

     
      <Image
        src="/banner-2.png"
        alt=""
        fill
        priority
        className="absolute inset-0 z-0 object-cover object-center"
      />

      
  <div className="pointer-events-none absolute bottom-0 right-0 z-10">
  <Image
    src="/coffee_bean.png"
    alt=""
    width={657}
    height={574}
    className="h-[574px] w-[657px] object-contain object-right-bottom drop-shadow-[8px_12px_10px_rgba(0,0,0,0.25)]"
  />
</div>

     
      <div className="relative z-20 mx-auto flex min-h-[350px] max-w-7xl items-center">

       
        <div className="relative z-20 max-w-[480px]">
          <h2 className="font-playfair text-3xl font-bold leading-tight text-white md:text-5xl">
            Get a chance to have an Amazing morning
          </h2>

          <p className="mt-5 max-w-[380px] text-sm leading-6 text-white md:text-base">
            We are giving you one time opportunity to
            experience a better life with coffee!
          </p>

          <div className="mt-7">
            <Button>Order Now</Button>
          </div>
        </div>

    
        <div className="pointer-events-none absolute right-[5%] top-1/2 z-30 hidden -translate-y-1/2 md:block">
          <Image
            src="/cup.png"
            alt="Coffee cup"
            width={300}
            height={574}
            className="h-[400px] w-auto object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.3)] lg:h-[440px]"
          />
        </div>
      </div>
    </section>
  );
}



