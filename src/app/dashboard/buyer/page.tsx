"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { Product, getProducts } from "@/lib/db";

export default function BuyerDesignsPage() {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Load designs (type="design") from IndexedDB
  useEffect(() => {
    if (!user) return;
    const fetchProducts = async () => {
      const all = await getProducts();
      setProducts(all.filter((p) => p.type === "design"));
      setLoading(false);
    };
    fetchProducts();
  }, [user]);

  if (!user) return <p className="text-center mt-20">Not logged in</p>;
  if (loading) return <p className="text-center mt-20">Loading designs...</p>;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">Designs Marketplace</h1>

      {products.length === 0 ? (
        <p className="text-gray-500">No designs available yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((d) => (
            <div
              key={d.id}
              className="border rounded-lg shadow hover:shadow-lg transition p-3 flex flex-col"
            >
              {d.image ? (
                <img
                  src={d.image}
                  alt={d.title || "Design Image"}
                  className="w-full h-40 object-cover rounded"
                />
              ) : (
                <div className="w-full h-40 bg-gray-200 flex items-center justify-center rounded">
                  No Image
                </div>
              )}
              <h3 className="font-semibold mt-2">{d.title}</h3>
              <p className="text-gray-600">${d.price.toFixed(2)}</p>
              <button
                onClick={() => addToCart(d.id, 1)}
                className="mt-auto bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 transition"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Global Cart Preview */}
      <div className="mt-10 border-t pt-4">
        <h2 className="text-xl font-semibold mb-2">My Cart</h2>
        {products.length === 0 ? (
          <p className="text-gray-500">No items yet</p>
        ) : null}
      </div>
    </main>
  );
}
