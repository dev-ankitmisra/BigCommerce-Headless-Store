import { NextResponse } from "next/server";
import { createCart } from "../../../lib/cart";

export async function POST(req: Request) {
  const body = await req.json();

  const cart = await createCart(
    body.productId
  );

  return NextResponse.json(cart);
}