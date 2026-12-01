import Image from "next/image";
import Button from "@/components/ui/button";
import Link from "next/link";
const coffees = [
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Coffee 50% | Milk 50%",
    price: "$8.50",
    image: "/cappuccino.png",
  },
  {
    id: "chai-latte",
    name: "Chai Latte",
    description: "Coffee 50% | Milk 50%",
    price: "$8.50",
    image: "/chai-latte.png",
  },
  {
    id: "macchiato",
    name: "Macchiato",
    description: "Coffee 50% | Milk 50%",
    price: "$8.50",
    image: "/macchiato.png",
  },
  {
    id: "espresso",
    name: "Espresso",
    description: "Coffee 50% | Milk 50%",
    price: "$8.50",
    image: "/expresso.png",
  },
];


export default function CoffeeMenu() {
  return (
    <section className="bg-[#FFF9F1] px-6 py-20 md:px-16 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="font-playfair text-3xl font-bold text-[#603809] md:text-5xl">
            Enjoy a new blend of coffee style
          </h2>

          <p className="mt-4 text-sm text-[#707070] md:text-base">
            Explore all flavours of coffee with us.
            There is always a new cup worth experiencing.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coffees.map((coffee) => (
            <div
              key={coffee.id}
              className="relative flex flex-col border border-[#F9C06A] bg-[#FFF9F1] text-center"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={coffee.image}
                  alt={coffee.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col items-center px-3 pb-8 pt-5">
                <h3 className="font-playfair text-xl font-bold text-[#603809]">
                  {coffee.name}
                </h3>

                <p className="mt-2 text-xs text-[#707070]">
                  {coffee.description}
                </p>

                <p className="mt-2 font-playfair text-lg font-bold text-[#603809]">
                  {coffee.price}
                </p>

                <div className="mt-5">
                  <Link href={`/order/${coffee.id}`}>
                    <Button>Order Now</Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}