import { useFeaturedProducts } from "@/hooks/use-products";
import { useCollections } from "@/hooks/use-collections";
import { ProductCard } from "@/components/ProductCard";
import { CollectionCard } from "@/components/CollectionCard";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const { data: featuredProducts } = useFeaturedProducts();
  const { data: collections } = useCollections();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Unsplash image of woman wearing jewellery */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xs md:text-sm uppercase tracking-[0.3em] mb-6"
          >
            Spring Collection 2024
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight"
          >
            Eternal <br className="md:hidden" /> Elegance
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Link href="/products">
              <span className="btn-primary bg-white text-black hover:bg-white/90 cursor-pointer">
                Discover Collection
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="container-wide">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-2">Curated for you</span>
              <h2 className="font-serif text-4xl">Featured Pieces</h2>
            </div>
            <Link href="/products">
              <span className="hidden md:flex items-center text-xs uppercase tracking-widest cursor-pointer hover:text-primary transition-colors">
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {featuredProducts?.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-[#F8F5F2]">
        <div className="container-wide grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-widest text-primary block mb-4">Our Philosophy</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Beauty in Every Detail</h2>
            <p className="text-muted-foreground font-light leading-relaxed mb-8">
              We believe that jewellery is more than just an accessory; it is an expression of individuality and a celebration of life's most precious moments. Our artisans pour their soul into every piece, ensuring perfection from the first sketch to the final polish.
            </p>
            <Link href="/about">
              <span className="btn-outline border-black text-black hover:bg-black hover:text-white cursor-pointer">
                Read Our Story
              </span>
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://pixabay.com/get/gbaaba66a9898f608c52d7ec1401a895d21d6233cce2648401b600e6a69fe8f93d574249a7fcacb95ef054e8b35235dc2a15f1c89bde000180d5dde1b881f9460_1280.jpg" 
                alt="Artisan working" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-24">
        <div className="container-wide">
          <h2 className="font-serif text-4xl text-center mb-16">The Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {collections?.map((collection, idx) => (
              <CollectionCard key={collection.id} collection={collection} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
