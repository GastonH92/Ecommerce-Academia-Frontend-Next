'use client'
import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const ProductQuantity = ({ max = 10 }) => {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => {
    if (quantity < max) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  return (
    <div>
      <h2 className="text-gray-800 mb-2 text-base font-medium">Cantidad</h2>

      <div className="flex items-center border border-gray-300 rounded-lg w-fit overflow-hidden">
        <button
          onClick={decreaseQuantity}
          disabled={quantity <= 1}
          className={`h-12 w-12 flex items-center justify-center transition ${
            quantity <= 1
              ? "cursor-not-allowed text-gray-400"
              : "hover:bg-gray-100 text-gray-800"
          }`}
        >
          <Minus className="w-4 h-4" />
        </button>

        <span className="w-12 text-center font-medium text-gray-900 select-none">
          {quantity}
        </span>

        <button
          onClick={increaseQuantity}
          disabled={quantity >= max}
          className={`h-12 w-12 flex items-center justify-center transition ${
            quantity >= max
              ? "cursor-not-allowed text-gray-400"
              : "hover:bg-gray-100 text-gray-800"
          }`}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <p className="text-sm text-gray-500 mt-1">
        {quantity >= max
          ? "Máximo disponible"
          : `Stock máximo: ${max}`}
      </p>
    </div>
  );
};

export default ProductQuantity;
