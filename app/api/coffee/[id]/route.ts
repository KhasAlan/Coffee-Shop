
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const coffee = await prisma.coffee.findUnique({
      where: { id },
    });

    if (!coffee) {
      return NextResponse.json(
        { message: "Coffee not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(coffee);
  } catch (error) {
    console.error("GET coffee error:", error);

    return NextResponse.json(
      { message: "Failed to fetch coffee" },
      { status: 500 }
    );
  }
}


export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updatedCoffee = await prisma.coffee.update({
      where: { id },
      data: body,
    });

    return NextResponse.json(updatedCoffee);
  } catch (error) {
    console.error("PATCH coffee error:", error);

    return NextResponse.json(
      { message: "Failed to update coffee" },
      { status: 500 }
    );
  }
}


export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.coffee.delete({
      where: { id },
    });

    return NextResponse.json({
      message: "Coffee deleted successfully",
    });
  } catch (error) {
    console.error("DELETE coffee error:", error);

    return NextResponse.json(
      { message: "Failed to delete coffee" },
      { status: 500 }
    );
  }
}
