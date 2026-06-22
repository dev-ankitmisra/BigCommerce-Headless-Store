import { NextRequest, NextResponse } from "next/server";
import { updateCartItem } from "../../../../../../lib/cart";

export async function PUT(
  request: NextRequest,
  context: {
    params: Promise<{ cartId: string; itemId: string }>;
  }
) {
  const { cartId, itemId } = await context.params;
  const body = await request.json();

  const cart = await updateCartItem(
    cartId,
    itemId,
    body.quantity
  );

  return NextResponse.json(cart);
}