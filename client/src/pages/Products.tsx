import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Products() {
  const { data: products, isLoading } = useProducts();
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const categories = ["Rings", "Necklaces", "Earrings", "Bracelets"];

  const filteredProducts = categoryFilter 
    ? products?.filter(p => p.category === categoryFilter)
    : products;

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin h-8 w-8 border-t-2 border-primary rounded-full"></div>
    </div>;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-background">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl mb-4">Shop All</h1>
          <p className="text-muted-foreground font-light">Discover our handcrafted pieces.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-32">
              <div className="mb-8">
                <h3 className="text-xs uppercase tracking-widest font-bold mb-4 pb-2 border-b">Category</h3>
                <ul className="space-y-3">
                  <li 
                    className={cn("cursor-pointer text-sm hover:text-primary transition-colors", categoryFilter === null && "font-bold text-primary")}
                    onClick={() => setCategoryFilter(null)}
                  >
                    View All
                  </li>
                  {categories.map(cat => (
                    <li 
                      key={cat}
                      className={cn("cursor-pointer text-sm hover:text-primary transition-colors", categoryFilter === cat && "font-bold text-primary")}
                      onClick={() => setCategoryFilter(cat)}
                    >
                      {cat}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest font-bold mb-4 pb-2 border-b">Material</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="cursor-pointer hover:text-primary">Gold (18k)</li>
                  <li className="cursor-pointer hover:text-primary">Silver</li>
                  <li className="cursor-pointer hover:text-primary">Rose Gold</li>
                  <li className="cursor-pointer hover:text-primary">Platinum</li>
                </ul>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {filteredProducts?.length === 0 && (
              <div className="text-center py-24 text-muted-foreground">
                No products found in this category.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
