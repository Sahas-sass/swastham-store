import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  id: string;
  title: string;
  category: string;
  price: string;
  image: string;
}

export default function ProductCard({ id, title, category, price, image }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
      
      
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-green-800">
          {category}
        </div>
      </div>

     
      <div className="p-5">
        <h3 className="font-serif text-lg font-bold text-gray-900 mb-1">{title}</h3>
        <p className="text-green-700 font-semibold mb-4">{price}</p>
        
        
        <Link 
          href={`/products/${id}`} 
          className="flex items-center text-sm font-medium text-gray-500 hover:text-green-700 transition-colors"
        >
          View Details <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>

    </div>
  );
}