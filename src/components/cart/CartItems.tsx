"use client";

import { useEffect, useState } from "react";

export default function CartItems() {
  const [cart, setCart] = useState<any>(null);

  useEffect(() => {
    const cartId =
      localStorage.getItem("cartId");

    if (!cartId) return;

    fetch(`/api/cart/${cartId}`)
      .then((res) => res.json())
      .then((data) => setCart(data));
  }, []);

  async function updateQuantity(
    itemId: string,
    quantity: number
  ) {
    if (quantity < 1) return;

    const cartId = localStorage.getItem("cartId");
    if (!cartId) return;

    const response = await fetch(
      `/api/cart/${cartId}/items/${itemId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quantity }),
      }
    );

    if (!response.ok) return;

    const updatedCart = await response.json();
    setCart(updatedCart);
  }

  if (!cart)
    return <p>Your cart is empty.</p>;

  return (
    <div>
      {cart.lineItems.physicalItems.map(
        (item: any) => (
          <div
            key={item.id}
            className="border p-4 mb-4"
          >
            <h2>{item.name}</h2>

            <button onClick={() =>updateQuantity( item.id, item.quantity - 1)}>
  -
</button>

<span>{item.quantity}</span>

<button
  onClick={() =>
    updateQuantity(
      item.id,
      item.quantity + 1
    )
  }
>
  +
</button>

            <p>
              Price: ${item.salePrice}
            </p>
          </div>
        )
      )}
    </div>
  );
}