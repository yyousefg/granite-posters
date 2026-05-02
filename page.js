import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Conor McGregor Poster",
    price: 39,
    image: "https://via.placeholder.com/300",
  },
  {
    id: 2,
    name: "Granite Style Art",
    price: 49,
    image: "https://via.placeholder.com/300",
  },
];

export default function Home() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-4xl font-bold mb-6">Granite Posters</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-gray-900 p-4 rounded-2xl shadow-lg">
            <img src={product.image} className="rounded-xl mb-4" />
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-400">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="mt-3 bg-white text-black px-4 py-2 rounded-xl"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold">Cart ({cart.length})</h2>
        {cart.map((item, index) => (
          <p key={index}>{item.name}</p>
        ))}

        {cart.length > 0 && (
          <button className="mt-4 bg-green-500 px-6 py-3 rounded-xl">
            Checkout (Stripe)
          </button>
        )}
      </div>
    </div>
  );
}
