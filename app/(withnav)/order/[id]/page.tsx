
import Image from "next/image";
import Link from "next/link";
import type { Coffee } from "@/entities/coffee/types/coffee.types";

export const instant = false;

async function getCoffee(id: string): Promise<Coffee | null> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/coffee/${id}`,
    {
      cache: "no-store",
    }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to fetch coffee");
  }

  return response.json();
}

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const coffee = await getCoffee(id);

  if (!coffee) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF9F1]">
        <h1 className="font-playfair text-4xl text-[#603809]">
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
    <main className="min-h-screen bg-[#FFF9F1] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-5xl">
        <Link href="/menu" className="text-sm uppercase text-[#B8864B]">
          ← Back to Menu
        </Link>

        <div className="mt-10 grid items-center gap-12 md:grid-cols-2">
          <div className="relative h-[400px] bg-[#F1E9DF]">
            <Image
              src={imageSrc}
              alt={coffee.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-8"
            />
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[4px] text-[#B8864B]">
              Your Selection
            </p>

            <h1 className="mb-6 font-playfair text-5xl text-[#603809]">
              {coffee.name}
            </h1>

            <p className="mb-6 text-[#707070]">
              {coffee.description}
            </p>

            <p className="font-playfair text-3xl font-bold text-[#603809]">
              ${coffee.price.toFixed(2)}
            </p>

            <div className="mt-10">
              <Link
                href="/menu"
                className="inline-block bg-[#603809] px-8 py-4 text-white transition hover:bg-[#B8864B]"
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
