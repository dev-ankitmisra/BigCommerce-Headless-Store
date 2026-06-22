import CartItems from "../../components/cart/CartItems";

export default function CartPage() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        Shopping Cart
      </h1>

      <CartItems />
    </div>
  );
}