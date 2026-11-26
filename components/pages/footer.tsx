import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative min-h-[934px] overflow-visible bg-[#603809] px-6 pb-28 pt-32 text-white md:px-12 lg:px-16">

   
      <Image
        src="/banner_overlay-2.png"
        alt=""
        fill
        priority
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      />

    
      <Image
        src="/overay_coffee.png"
        alt=""
        width={1366}
        height={698}
        className="pointer-events-none absolute left-1/2 bottom-0 z-[1] h-[698px] w-[1366px] max-w-none -translate-x-1/2 object-contain object-bottom"
      />

     
      

   
      <div className="relative z-10 mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">

       
        <div>
          <h2 className="font-playfair text-3xl italic">
            Bean Scene
          </h2>

          <p className="mt-6 max-w-[330px] text-xs leading-[1.6]">
            Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry&apos;s
            standard dummy text ever since the 1500s, when an unknown
            printer took a galley of type and scrambled it to make
            a type specimen book.
          </p>



<div className="mt-5 flex items-center gap-4">
  <a
    href="https://www.facebook.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
    className="flex h-5 w-5 items-center justify-center text-white transition-opacity hover:opacity-70"
  >
    <FaFacebookF size={18} />
  </a>

  <a
    href="https://www.instagram.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="flex h-5 w-5 items-center justify-center text-white transition-opacity hover:opacity-70"
  >
    <FaInstagram size={20} />
  </a>

  <a
    href="https://www.youtube.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="YouTube"
    className="flex h-5 w-5 items-center justify-center text-white transition-opacity hover:opacity-70"
  >
    <FaYoutube size={20} />
  </a>

  <a
    href="https://twitter.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Twitter"
    className="flex h-5 w-5 items-center justify-center text-white transition-opacity hover:opacity-70"
  >
    <FaTwitter size={20} />
  </a>
</div>


        </div>

    
        <div>
          <h3 className="font-playfair text-xl font-bold">
            About
          </h3>

          <ul className="mt-8 space-y-4 text-sm">
            <li>Menu</li>
            <li>Features</li>
            <li>News &amp; Blogs</li>
            <li>Help &amp; Supports</li>
          </ul>
        </div>

       
        <div>
          <h3 className="font-playfair text-xl font-bold">
            Company
          </h3>

          <ul className="mt-8 space-y-4 text-sm">
            <li>How we work</li>
            <li>Terms of service</li>
            <li>Pricing</li>
            <li>FAQ</li>
          </ul>
        </div>

       
        <div>
          <h3 className="font-playfair text-xl font-bold">
            Contact Us
          </h3>

          <div className="mt-8 space-y-4 text-xs leading-[1.6]">
            <p>
              Akshya Nagar 1st Block 1st Cross,
              Rammurthy Nagar, Bangalore-560016
            </p>

            <p>+1 202-918-2132</p>
            <p>beanscene@gmail.com</p>
            <p>www.beanscene.com</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
