
import Image from "next/image";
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

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const coffee = coffees.find((item) => item.id === id);

  if (!coffee) {
    return (
      <main className="min-h-screen bg-[#FFF9F1] flex flex-col items-center justify-center">
        <h1 className="font-playfair text-4xl text-[#603809]">
          Coffee Not Found
        </h1>
        <Link href="/" className="mt-6 text-[#B8864B]">
          Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF9F1] px-6 pt-36 pb-20">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-[#B8864B] uppercase text-sm">
          ← Back to Home
        </Link>

        <div className="grid md:grid-cols-2 gap-12 items-center mt-10">
          <div className="relative h-[400px] bg-[#F1E9DF]">
            <Image
              src={coffee.image}
              alt={coffee.name}
              fill
              className="object-contain p-8"
            />
          </div>

          <div>
            <p className="text-[#B8864B] uppercase tracking-[4px] text-xs mb-4">
              Your Selection
            </p>

            <h1 className="font-playfair text-5xl text-[#603809] mb-6">
              {coffee.name}
            </h1>

            <p className="text-[#707070] mb-6">
              {coffee.description}
            </p>

            <p className="font-playfair text-3xl font-bold text-[#603809]">
              {coffee.price}
            </p>

            <div className="mt-10">
              <Link
                href="/menu"
                className="inline-block bg-[#603809] text-white px-8 py-4 hover:bg-[#B8864B] transition"
              >
                Explore More Coffee
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
