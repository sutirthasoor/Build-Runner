import { Product, Collection, Blog } from "@shared/schema";

// MOCK DATA
export const MOCK_COLLECTIONS: Collection[] = [
  {
    id: 1,
    title: "The Heritage Collection",
    slug: "heritage",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1000",
    description: "Timeless pieces passed down through generations.",
  },
  {
    id: 2,
    title: "Modern Minimalist",
    slug: "modern-minimalist",
    image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=1000",
    description: "Clean lines and understated elegance for the contemporary soul.",
  },
  {
    id: 3,
    title: "Bridal Éternel",
    slug: "bridal",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=1000",
    description: "Celebrate love with diamonds that last forever.",
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Aurum Solis Ring",
    slug: "aurum-solis-ring",
    price: 1250,
    description: "Hand-forged 18k gold ring with a solitaire diamond.",
    category: "Rings",
    material: "Gold",
    images: ["https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: true,
  },
  {
    id: 2,
    name: "Lunar Pearl Necklace",
    slug: "lunar-pearl-necklace",
    price: 890,
    description: "Freshwater pearls strung on delicate silk thread.",
    category: "Necklaces",
    material: "Pearl",
    images: ["https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: true,
  },
  {
    id: 3,
    name: "Obsidian Studs",
    slug: "obsidian-studs",
    price: 450,
    description: "Deep black obsidian set in sterling silver.",
    category: "Earrings",
    material: "Silver",
    images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: false,
  },
  {
    id: 4,
    name: "Ethereal Gold Bangle",
    slug: "ethereal-gold-bangle",
    price: 2100,
    description: "A statement piece that catches every ray of light.",
    category: "Bracelets",
    material: "Gold",
    images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: true,
  },
  {
    id: 5,
    name: "Diamond Pave Hoop",
    slug: "diamond-pave-hoop",
    price: 3400,
    description: "Classic hoops encrusted with ethically sourced diamonds.",
    category: "Earrings",
    material: "Diamond",
    images: ["https://images.unsplash.com/photo-1596944924616-b0e1217e5d2a?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: false,
  },
  {
    id: 6,
    name: "Rose Gold Pendant",
    slug: "rose-gold-pendant",
    price: 750,
    description: "Soft rose gold in a modern geometric shape.",
    category: "Necklaces",
    material: "Rose Gold",
    images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: false,
  }
];

export const MOCK_BLOGS: Blog[] = [
  {
    id: 1,
    title: "The Art of Layering",
    slug: "art-of-layering",
    content: "Discover how to style necklaces of varying lengths for a sophisticated look...",
    date: "October 12, 2024",
    image: "https://images.unsplash.com/photo-1509319117193-518da7277289?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 2,
    title: "Caring for Your Pearls",
    slug: "caring-for-pearls",
    content: "Pearls are organic gemstones that require specific care to maintain their luster...",
    date: "September 28, 2024",
    image: "https://images.unsplash.com/photo-1522125670776-3c7abb882bc2?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 3,
    title: "Behind the Bench: Our Artisan Process",
    slug: "artisan-process",
    content: "Step into our atelier and witness the craftsmanship behind every piece...",
    date: "September 15, 2024",
    image: "https://images.unsplash.com/photo-1617038224558-28d3d4a004eb?auto=format&fit=crop&q=80&w=1000",
  }
];

// Helper to simulate async delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  products: {
    list: async () => { await delay(500); return MOCK_PRODUCTS; },
    get: async (slug: string) => { await delay(300); return MOCK_PRODUCTS.find(p => p.slug === slug); }
  },
  collections: {
    list: async () => { await delay(500); return MOCK_COLLECTIONS; },
    get: async (slug: string) => { await delay(300); return MOCK_COLLECTIONS.find(c => c.slug === slug); }
  },
  blogs: {
    list: async () => { await delay(500); return MOCK_BLOGS; },
    get: async (slug: string) => { await delay(300); return MOCK_BLOGS.find(b => b.slug === slug); }
  },
  contact: {
    submit: async (data: any) => { await delay(1000); return { success: true }; }
  }
};
