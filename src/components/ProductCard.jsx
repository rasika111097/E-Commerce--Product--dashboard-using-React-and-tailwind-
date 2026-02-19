import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-4 hover:scale-105 transition duration-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded"
      />

      <h2 className="text-lg font-semibold mt-3">{product.name}</h2>

      <p className="text-gray-600">${product.price}</p>

      {/* Conditional Rendering */}
      {!product.inStock ? (
        <span className="text-red-600 font-bold">Sold Out ❌</span>
      ) : (
        <span className="text-green-600 font-semibold">In Stock ✅</span>
      )}

      {/* Highlight expensive products */}
      {product.price > 1000 && (
        <div className="mt-2">
          <span className="bg-yellow-400 text-sm px-2 py-1 rounded">
            Premium
          </span>
        </div>
      )}
    </div>
  );
};

export default ProductCard;