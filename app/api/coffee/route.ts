
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET — получить все товары
export async function GET() {
  try {
    const coffee = await prisma.coffee.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(coffee);
  } catch (error) {
    console.error("GET coffee error:", error);

    return NextResponse.json(
      { message: "Failed to fetch coffee" },
      { status: 500 }
    );
  }
}

// POST — добавить новый товар
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, description, price, image, category } = body;

    if (
      !name ||
      !description ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      !image ||
      !category
    ) {
      return NextResponse.json(
        { message: "Invalid coffee data" },
        { status: 400 }
      );
    }

    const newCoffee = await prisma.coffee.create({
      data: {
        name,
        description,
        price,
        image,
        category,
      },
    });

    return NextResponse.json(newCoffee, { status: 201 });
  } catch (error) {
    console.error("POST coffee error:", error);

    return NextResponse.json(
      { message: "Failed to create coffee" },
      { status: 500 }
    );
  }
}
