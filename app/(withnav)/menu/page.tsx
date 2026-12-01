
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coffee Menu | Bean Scene",
  description: "Explore our collrction of freshly prepared coffee drinks."
}

interface Coffee {
  id: string;
  name: string;
  description: string;
  base_price: number;
  subcategory: string;
  image_url: string;
  featured: boolean;
  in_stock: boolean;
}

const coffeeImages: Record<string, string> = {
  cof_001: "/expresso.png",
  cof_002: "/coffee_image.png",
  cof_003: "/coffee-cup.png",
  cof_004: "/Macchiato.png",
  cof_005: "/Chai-Latte.png",
  cof_006: "/cappuccino.png",
  cof_007: "/cup_coffee1.png",
  cof_008: "/cup_coffee2.png",
  cof_009: "/coffee_blast.png",
  cof_010: "/Macchiato.png",
  cof_011: "/coffee_bean.png",
  cof_012: "/coffee_image.png",
  cof_013: "/coffee-cup.png",
  cof_014: "/coffe_blast2.png",
  cof_015: "/Chai-Latte.png",
  cof_016: "/cup.png",
};

async function getCoffee(): Promise<Coffee[]> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/coffee`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch coffee");
  }

  return response.json();
}

export default async function Menu() {
  const coffee = await getCoffee();

  return (
    <main className="bg-[#F8F5F0] min-h-screen">
    
      <section className="bg-[#3B2418] text-white pt-36 pb-24 px-6 text-center">
        <p className="text-[#D4A762] uppercase tracking-[5px] text-sm mb-5">
          Discover our collection
        </p>

        <h1 className="font-playfair text-5xl md:text-7xl mb-6">
          Our Coffee Menu
        </h1>

        <p className="max-w-xl mx-auto text-[#E5D8CA] leading-8">
          Every cup tells a story. Explore our carefully selected coffee
          collection, crafted with passion and served with love.
        </p>
      </section>

      {/* Coffee collection */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-[#B8864B] uppercase tracking-[4px] text-xs mb-3">
            Freshly prepared for you
          </p>

          <h2 className="font-playfair text-4xl text-[#3B2418]">
            Explore Our Drinks
          </h2>

          <p className="text-[#8B7868] mt-4">
            Discover {coffee.length} special coffee creations
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {coffee.map((item) => (
            <Link
              href={`/menu/${item.id}`}
              key={item.id}
              className="group bg-white border border-[#E9DFD3] rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-64 bg-[#F1E9DF] overflow-hidden">
                <Image
                  src={coffeeImages[item.id] || "/coffee_image.png"}
                  alt={item.name}
                  fill
                  className="object-contain p-5 group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                {item.featured && (
                  <span className="absolute top-4 left-4 bg-[#B8864B] text-white text-[10px] uppercase tracking-widest px-3 py-2">
                    Featured
                  </span>
                )}
              </div>

              <div className="p-6 text-center">
                <p className="text-[#B8864B] text-[10px] uppercase tracking-[2px] mb-3">
                  {item.subcategory}
                </p>

                <h3 className="font-playfair text-xl text-[#3B2418] mb-3 group-hover:text-[#B8864B] transition-colors">
                  {item.name}
                </h3>

                <p className="text-[#8B7868] text-sm leading-6 line-clamp-2 min-h-12">
                  {item.description}
                </p>

                <div className="flex items-center justify-between mt-6 pt-5 border-t border-[#EEE5DB]">
                  <span className="text-[#3B2418] font-semibold text-lg">
                    ${item.base_price.toFixed(2)}
                  </span>

                  <span className="text-[#B8864B] text-xs uppercase tracking-wider">
                    View Details →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
