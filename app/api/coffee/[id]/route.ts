
import { coffee } from "@/mock/coffee";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const product = coffee.find((item) => item.id === id);

  if (!product) {
    return NextResponse.json(
      { message: "Coffee not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(product);
}
