"use client";

export default function AddToCart({
  productId,
}: {
  productId: number;
}) {
  async function handleAddToCart() {
    const response = await fetch("/api/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
      }),
    });

    const cart = await response.json();

    localStorage.setItem(
      "cartId",
      cart.id
    );

    alert("Added to cart");
  }

  return (
    <button
      onClick={handleAddToCart}
      className="bg-black text-white px-6 py-3 rounded"
    >
      Add To Cart
    </button>
  );
}