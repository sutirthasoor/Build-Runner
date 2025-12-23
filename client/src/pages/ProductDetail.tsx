import { useProduct } from "@/hooks/use-products";
import { useParams } from "wouter";
import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, Share2, Heart } from "lucide-react";
import { apiRequest } from "@/lib/queryClient"; // Using dummy apiRequest for now since we have mock data
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const params = useParams();
  const slug = params.slug || "";
  const { data: product, isLoading } = useProduct(slug);
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  if (isLoading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!product) return <div className="h-screen flex items-center justify-center">Product not found</div>;

  const handleAddToCart = () => {
    toast({
      title: "Added to Cart",
      description: `${quantity}x ${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-background">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Images */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Gallery thumbnails would go here */}
          </motion.div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <span className="text-xs uppercase tracking-widest text-muted-foreground mb-4">{product.category} / {product.material}</span>
            <h1 className="font-serif text-4xl md:text-5xl mb-6">{product.name}</h1>
            <p className="text-2xl font-light mb-8">${product.price.toLocaleString()}</p>
            
            <div className="prose prose-sm text-muted-foreground mb-10 font-light leading-relaxed">
              <p>{product.description}</p>
              <p>Each piece is handcrafted in our atelier with ethical sourcing and meticulous attention to detail. Comes with a certificate of authenticity and our signature packaging.</p>
            </div>

            <div className="flex items-center space-x-6 mb-8">
              <div className="flex items-center border border-border">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 hover:bg-gray-50 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-medium min-w-[3rem] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-4 hover:bg-gray-50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="btn-primary flex-1 h-[58px]"
              >
                Add to Bag
              </button>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <button className="flex items-center hover:text-primary transition-colors">
                <Heart className="w-4 h-4 mr-2" /> Add to Wishlist
              </button>
              <button className="flex items-center hover:text-primary transition-colors">
                <Share2 className="w-4 h-4 mr-2" /> Share
              </button>
            </div>

            <div className="mt-12 pt-12 border-t border-border space-y-4">
              <div className="flex justify-between items-center cursor-pointer group">
                <span className="font-medium group-hover:text-primary transition-colors">Details & Dimensions</span>
                <Plus className="w-4 h-4" />
              </div>
              <div className="flex justify-between items-center cursor-pointer group">
                <span className="font-medium group-hover:text-primary transition-colors">Shipping & Returns</span>
                <Plus className="w-4 h-4" />
              </div>
              <div className="flex justify-between items-center cursor-pointer group">
                <span className="font-medium group-hover:text-primary transition-colors">Care Instructions</span>
                <Plus className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
