
import Image from "next/image";

export default function Subscribe() {
  return (
    <section className="relative z-20 h-[320px] overflow-visible bg-[#603809]">
    
      <Image
        src="/banner-2.png"
        alt=""
        fill
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-[#603809]/40" />

      




   


<Image
  src="/cup_coffee1.png"
  alt=""
  width={444}
  height={358}
   className="pointer-events-none absolute left-[-147px] top-[100px] z-[20] hidden h-[358px] w-[444px] object-contain md:block"
  
/>


<Image
  src="/cup_coffee1.png"
  alt=""
  width={444}
  height={358}
  className="pointer-events-none absolute right-[-130px] top-[100px] z-[20] hidden h-[358px] w-[444px] object-contain md:block"
/>



     
      <div className="relative z-[2] mx-auto flex h-full max-w-[900px] flex-col items-center px-5 pt-[55px] text-center text-white">
        <h2 className="font-playfair text-3xl font-bold md:text-[48px] md:leading-[1.2]">
          Subscribe to get the Latest News
        </h2>

        <p className="mt-5 text-sm md:text-[18px]">
          Don&apos;t miss out on our latest news, updates, tips and special offers
        </p>

        <div className="mt-7 flex h-[64px] w-full max-w-[560px] overflow-hidden rounded-[4px]">
          <input
            type="email"
            placeholder="Enter your mail"
            className="min-w-0 flex-1 bg-[#FFF9F1] px-6 text-left text-base text-[#603809] outline-none placeholder:text-[#B8B8B8]"
          />

          <button
            type="button"
            className="w-[130px] shrink-0 bg-[#F9C06A] font-playfair text-base font-bold text-[#603809] transition hover:bg-[#F5B34E]"
          >
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}
