import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products/search?q=phone")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-600 dark:text-gray-300">Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Phone Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(p => (
          <div
            key={p.id}
            className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow hover:shadow-lg transition"
          >
            <img
              src={p.thumbnail}
              alt={p.title}
              className="w-full h-40 object-cover rounded-md mb-4"
            />
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="text-gray-500 dark:text-gray-300">Brand: {p.brand}</p>
            <p className="text-blue-600 dark:text-blue-400 font-bold">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
