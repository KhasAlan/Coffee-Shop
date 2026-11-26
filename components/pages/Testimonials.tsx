
import Image from "next/image";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#FFF9F1] px-6 py-20 md:py-24">

      
      <h2 className="text-center font-playfair text-3xl font-bold text-[#603809] md:text-5xl">
        Our coffee perfection feedback
      </h2>

      <p className="mt-4 text-center text-sm text-[#707070] md:text-base">
        Our customers has amazing things to say about us
      </p>

      
      <div className="relative mx-auto mt-14 max-w-[900px]">

      
 
<Image
  src="/coffee_blast.png"
  alt=""
  width={498}
  height={272}
  className="pointer-events-none absolute right-[-60px] top-[-35px] z-20 hidden w-[350px] rotate-180 object-contain md:block"
/>


<Image
  src="/coffee_blast.png"
  alt=""
  width={414}
  height={226}
  className="pointer-events-none absolute bottom-[-35px] left-[-40px] z-20 hidden w-[300px] object-contain md:block"
/>

        
        <div className="relative min-h-[450px] border border-[#F1E5D2] bg-[#F9F3E8] px-8 py-10 text-center md:px-20 md:py-12">

          
          <div className="mb-4 text-left font-serif text-7xl leading-none text-[#603809]">
            “
          </div>

         
          <p className="mx-auto max-w-[700px] text-sm font-medium leading-7 text-[#6D6D6D] md:text-base">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of
            type and scrambled it to make a type specimen book. It has
            survived not only five centuries, but also the leap into
            electronic typesetting, remaining essentially unchanged. It was
            popularised in the 1960s with the release of Letraset....
          </p>

    
          <h3 className="mt-8 font-playfair text-2xl font-bold text-[#603809]">
            Jonny Thomas
          </h3>

         
          <p className="mt-1 text-sm text-[#707070]">
            Project Manager
          </p>

      
          <div className="absolute bottom-[-48px] left-1/2 z-30 h-[96px] w-[96px] -translate-x-1/2 overflow-hidden rounded-2xl bg-[#D9C2A0]">
            <Image
              src="/customer.png"
              alt="Jonny Thomas"
              width={96}
              height={96}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

    
        <div className="absolute left-[-25px] top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl bg-[#F9C06A] text-xl text-[#603809] shadow-md md:left-[-25px]">
          ←
        </div>

       
        <div className="absolute right-[-25px] top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl bg-[#F9C06A] text-xl text-[#603809] shadow-md md:right-[-25px]">
          →
        </div>
      </div>
    </section>
  );
}
