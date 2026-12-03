
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { Coffee } from "@/entities/coffee/types/coffee.types";

export const metadata: Metadata = {
  title: "Coffee Menu | Bean Scene",
  description: "Explore our collection of freshly prepared coffee drinks.",
};

export const instant = false;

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
    <main className="min-h-screen bg-[#F8F5F0]">
      {/* Hero section */}
      <section className="bg-[#3B2418] px-6 pb-24 pt-36 text-center text-white">
        <p className="mb-5 text-sm uppercase tracking-[5px] text-[#D4A762]">
          Discover our collection
        </p>

        <h1 className="mb-6 font-playfair text-5xl md:text-7xl">
          Our Coffee Menu
        </h1>

        <p className="mx-auto max-w-xl leading-8 text-[#E5D8CA]">
          Every cup tells a story. Explore our carefully selected coffee
          collection, crafted with passion and served with love.
        </p>
      </section>

      {/* Coffee collection */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs uppercase tracking-[4px] text-[#B8864B]">
            Freshly prepared for you
          </p>

          <h2 className="font-playfair text-4xl text-[#3B2418]">
            Explore Our Drinks
          </h2>

          <p className="mt-4 text-[#8B7868]">
            Discover {coffee.length} special coffee creations
          </p>
        </div>

        {coffee.length === 0 ? (
          <p className="text-center text-[#8B7868]">
            No coffee products available yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {coffee.map((item) => {
              const imageSrc =
                typeof item.image === "string" &&
                (item.image.startsWith("/") ||
                  item.image.startsWith("https://") ||
                  item.image.startsWith("http://"))
                  ? item.image
                  : "/coffee_image.png";

              return (
                <Link
                  href={`/menu/${item.id}`}
                  key={item.id}
                  className="group overflow-hidden rounded-sm border border-[#E9DFD3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-64 overflow-hidden bg-[#F1E9DF]">
                    <Image
                      src={imageSrc}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-5 transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6 text-center">
                    <p className="mb-3 text-[10px] uppercase tracking-[2px] text-[#B8864B]">
                      {item.category}
                    </p>

                    <h3 className="mb-3 font-playfair text-xl text-[#3B2418] transition-colors group-hover:text-[#B8864B]">
                      {item.name}
                    </h3>

                    <p className="min-h-12 line-clamp-2 text-sm leading-6 text-[#8B7868]">
                      {item.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#EEE5DB] pt-5">
                      <span className="text-lg font-semibold text-[#3B2418]">
                        ${item.price.toFixed(2)}
                      </span>

                      <span className="text-xs uppercase tracking-wider text-[#B8864B]">
                        View Details →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
