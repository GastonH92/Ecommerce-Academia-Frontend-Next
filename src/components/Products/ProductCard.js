import { Heart, Star, Volume2 } from "lucide-react"
import ImageProduct from "./ImageProduct"
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";

function truncateWords(text, maxWords) {
  const words = text.split(" ");
  return words.length > maxWords ? words.slice(0, maxWords).join(" ") + "…" : text;
}

export default function ProductCard({ product }) {
  const title = truncateWords(product.title, 10);
  const description = truncateWords(product.description, 20);

  return (
    <div className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg text-white overflow-hidden transition hover:scale-[1.01]">
      <div className="relative">
        <ImageProduct images={product.images} />
        <button
          aria-label="Agregar a favoritos"
          className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition"
        >
          <Heart className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-lg font-semibold truncate">{title}</h3>
          <p className="text-sm text-zinc-400 line-clamp-2">{description}</p>
        </div>

        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < 4 ? "fill-yellow-400 text-yellow-400" : "text-zinc-600"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 text-sm text-zinc-300">
          <Volume2 className="w-4 h-4 text-red-500" />
          Sonido profesional
        </div>

        <div className="text-2xl font-bold">${product.price}</div>
      </div>

      <div className="p-5 pt-0 flex gap-2">

        <div className="flex items-center justify-center gap-2 flex-1 py-2 rounded-lg">
         <AddToCartButton product={product} />
        </div>
        
        <Link
        href={`/product/${product.slug}/${product._id}`}
        className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-zinc-700 text-white hover:bg-zinc-800 transition"
        >
        Ver detalles
        </Link>
      </div>
    </div>
  )
}
