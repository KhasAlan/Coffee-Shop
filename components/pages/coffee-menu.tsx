
"use client";

import Image from "next/image";
import Button from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { coffeeService } from "@/entities/coffee/services/coffee.services";
import type { Coffee } from "@/entities/coffee/types/coffee.types";

export default function CoffeeMenu() {
  const [coffees, setCoffees] = useState<Coffee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCoffees = async () => {
      try {
        const data = await coffeeService.getAll();
        setCoffees(data);
      } catch (error) {
        console.error("Failed to load coffee menu:", error);
        setError("Failed to load coffee menu.");
      } finally {
        setLoading(false);
      }
    };

    fetchCoffees();
  }, []);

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

        {loading ? (
          <p className="mt-12 text-center text-[#603809]">
            Loading coffee...
          </p>
        ) : error ? (
          <p className="mt-12 text-center text-red-600">
            {error}
          </p>
        ) : coffees.length === 0 ? (
          <p className="mt-12 text-center text-[#707070]">
            No coffee products available.
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coffees.map((coffee) => {
              const imageSrc =
                coffee.image && coffee.image.startsWith("/")
                  ? coffee.image
                  : "/coffee_image.png";

              return (
                <div
                  key={coffee.id}
                  className="relative flex flex-col border border-[#F9C06A] bg-[#FFF9F1] text-center"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={imageSrc}
                      alt={coffee.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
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
                      ${coffee.price.toFixed(2)}
                    </p>

                    <div className="mt-5">
                      <Link href={`/order/${coffee.id}`}>
                        <Button>Order Now</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
