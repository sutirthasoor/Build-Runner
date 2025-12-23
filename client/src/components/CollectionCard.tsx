import { Collection } from "@shared/schema";
import { Link } from "wouter";
import { motion } from "framer-motion";

export function CollectionCard({ collection, index }: { collection: Collection; index: number }) {
  return (
    <Link href={`/collections/${collection.slug}`}>
      <motion.div 
        className="relative group cursor-pointer aspect-[3/4] overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: index * 0.1, duration: 0.8 }}
        viewport={{ once: true }}
      >
        <img 
          src={collection.image} 
          alt={collection.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
          <h3 className="font-serif text-3xl md:text-4xl mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            {collection.title}
          </h3>
          <div className="w-12 h-[1px] bg-white/50 my-4" />
          <p className="text-sm font-light max-w-xs opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
            {collection.description}
          </p>
          <span className="mt-8 text-xs uppercase tracking-widest border border-white px-6 py-2 hover:bg-white hover:text-black transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 delay-200">
            Explore
          </span>
        </div>
      </motion.div>
    </Link>
  );
}
