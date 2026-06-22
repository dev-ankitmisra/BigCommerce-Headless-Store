import { NextRequest, NextResponse } from "next/server";
import { getCart } from "../../../../lib/cart";

export async function GET(
  req: NextRequest,
  context: {
    params: Promise<{ cartId: string }>;
  }
) {
  const { cartId } = await context.params;
  const cart = await getCart(cartId);

  return NextResponse.json(cart);
}