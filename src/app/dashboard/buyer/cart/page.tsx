"use client";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function BuyerCartPage() {
  const { user } = useAuth();
  const { state, removeFromCart, clearCart } = useCart();

  if (!user) return <p className="text-center mt-20">Not logged in</p>;

  const total = state.items.reduce((sum, item) => sum + item.price, 0);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Cart</h1>

      {state.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-3">
            {state.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between border rounded p-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-gray-600">${item.price}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-between items-center border-t pt-4">
            <h2 className="text-xl font-semibold">Total: ${total}</h2>
            <div className="flex gap-3">
              <button
                onClick={clearCart}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Clear Cart
              </button>
              <button
                onClick={() => alert(`Checkout coming soon! Total: $${total}`)}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
