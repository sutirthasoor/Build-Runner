import { Product } from "@shared/schema";
import { Link } from "wouter";
import { motion } from "framer-motion";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`}>
      <motion.div 
        className="group cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
          
          {product.isFeatured && (
            <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-white/90 px-2 py-1 backdrop-blur-sm">
              Featured
            </span>
          )}
        </div>
        
        <div className="text-center space-y-1">
          <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{product.category}</p>
          <p className="font-medium text-sm text-foreground pt-1">${product.price.toLocaleString()}</p>
        </div>
      </motion.div>
    </Link>
  );
}
