
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

interface Coffee {
  id: string;
  name: string;
  description: string;
  base_price: number;
  subcategory: string;
  temperature: string;
  brew_method: string;
  roast_level: string;
  calories: number;
  caffeine_mg: number;
  in_stock: boolean;
  featured: boolean;
}


export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const coffee = await getCoffee(id);

  return {
    title: coffee ? `${coffee.name} | Bean Scene` : "Coffee Not Found | Bean Scene",
    description: coffee
      ? coffee.description
      : "This coffee product was not found.",
  };
}


const coffeeImages: Record<string, string> = {
  cof_001: "/expresso.png",
  cof_002: "/coffee_bean.png",
  cof_003: "/coffee-cup.png",
  cof_004: "/Macchiato.png",
  cof_005: "/Chai-Latte.png",
  cof_006: "/cappuccino.png",
  cof_007: "/cup_coffee1.png",
  cof_008: "/cup_coffee2.png",
  cof_009: "/coffee_blast.png",
  cof_010: "/Macchiato.png",
  cof_011: "/coffee_bean.png",
  cof_012: "/coffee-cup.png",
  cof_013: "/coffee-cup.png",
  cof_014: "/coffe_blast2.png",
  cof_015: "/Chai-Latte.png",
  cof_016: "/cup.png",
};

async function getCoffee(id: string): Promise<Coffee | null> {
  const response = await fetch(
    `http://localhost:3000/api/coffee/${id}`,
    { cache: "no-store" }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to fetch coffee");
  }

  return response.json();
}

export default async function CoffeeDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const coffee = await getCoffee(id);

  if (!coffee) {
    return (
      <main className="min-h-screen bg-[#F8F5F0] flex flex-col items-center justify-center">
        <h1 className="font-playfair text-4xl text-[#3B2418]">
          Coffee Not Found
        </h1>
        <Link href="/menu" className="mt-6 text-[#B8864B]">
          Back to Menu
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F5F0] pt-36 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/menu"
          className="text-[#B8864B] text-sm uppercase tracking-widest"
        >
          ← Back to Menu
        </Link>

        <div className="grid md:grid-cols-2 gap-16 items-center mt-10">
          <div className="relative h-[450px] bg-[#F1E9DF] rounded-sm">
            <Image
              src={coffeeImages[coffee.id] || "/coffee-cup.png"}
              alt={coffee.name}
              fill
              className="object-contain p-10"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="text-[#B8864B] uppercase tracking-[4px] text-xs mb-4">
              {coffee.subcategory}
            </p>

            <h1 className="font-playfair text-5xl text-[#3B2418] mb-6">
              {coffee.name}
            </h1>

            <p className="text-[#8B7868] leading-8 mb-8">
              {coffee.description}
            </p>

            <p className="text-3xl font-semibold text-[#3B2418] mb-8">
              ${coffee.base_price.toFixed(2)}
            </p>

            <div className="border-t border-[#E9DFD3] py-6 space-y-4 text-[#6F5A49]">
              <p>Temperature: {coffee.temperature}</p>
              <p>Brew Method: {coffee.brew_method}</p>
              <p>Roast Level: {coffee.roast_level}</p>
              <p>Calories: {coffee.calories}</p>
              <p>Caffeine: {coffee.caffeine_mg} mg</p>
              <p>
                Availability: {coffee.in_stock ? "In Stock" : "Out of Stock"}
              </p>
            </div>

            {coffee.featured && (
              <span className="inline-block mt-4 bg-[#B8864B] text-white text-xs uppercase tracking-widest px-4 py-2">
                Featured Coffee
              </span>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
