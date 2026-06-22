import { NextRequest, NextResponse } from "next/server";
import { removeCartItem } from "../../../../../../../lib/cart";

export async function DELETE(
  request: NextRequest,
  context: {
    params: Promise<{ cartId: string; itemId: string }>;
  }
) {
  const { cartId, itemId } = await context.params;
  const result = await removeCartItem(
    cartId,
    itemId
  );

  return NextResponse.json(result);
}