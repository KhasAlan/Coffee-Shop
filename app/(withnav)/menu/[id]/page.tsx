
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { Coffee } from "@/entities/coffee/types/coffee.types";

export const instant = false;

async function getCoffee(id: string): Promise<Coffee | null> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/coffee/${id}`,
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const coffee = await getCoffee(id);

  return {
    title: coffee
      ? `${coffee.name} | Bean Scene`
      : "Coffee Not Found | Bean Scene",
    description: coffee
      ? coffee.description
      : "This coffee product was not found.",
  };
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
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F8F5F0]">
        <h1 className="font-playfair text-4xl text-[#3B2418]">
          Coffee Not Found
        </h1>

        <Link href="/menu" className="mt-6 text-[#B8864B]">
          Back to Menu
        </Link>
      </main>
    );
  }

  const imageSrc =
    typeof coffee.image === "string" &&
    (coffee.image.startsWith("/") ||
      coffee.image.startsWith("https://") ||
      coffee.image.startsWith("http://"))
      ? coffee.image
      : "/coffee_image.png";

  return (
    <main className="min-h-screen bg-[#F8F5F0] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/menu"
          className="text-sm uppercase tracking-widest text-[#B8864B]"
        >
          ← Back to Menu
        </Link>

        <div className="mt-10 grid items-center gap-16 md:grid-cols-2">
          <div className="relative h-[450px] rounded-sm bg-[#F1E9DF]">
            <Image
              src={imageSrc}
              alt={coffee.name}
              fill
              className="object-contain p-10"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[4px] text-[#B8864B]">
              {coffee.category}
            </p>

            <h1 className="mb-6 font-playfair text-5xl text-[#3B2418]">
              {coffee.name}
            </h1>

            <p className="mb-8 leading-8 text-[#8B7868]">
              {coffee.description}
            </p>

            <p className="mb-8 text-3xl font-semibold text-[#3B2418]">
              ${coffee.price.toFixed(2)}
            </p>

            <div className="space-y-4 border-t border-[#E9DFD3] py-6 text-[#6F5A49]">
              <p>Category: {coffee.category}</p>
              <p>Product ID: {coffee.id}</p>
            </div>

            <Link
              href="/menu"
              className="mt-6 inline-block bg-[#B8864B] px-8 py-3 text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#3B2418]"
            >
              Back to Menu
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
