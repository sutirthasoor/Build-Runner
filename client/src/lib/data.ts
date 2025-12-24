import { Product, Collection, Blog } from "@shared/schema";

// INDIANIZED DATA with Indian Prices (INR)
export const MOCK_COLLECTIONS: Collection[] = [
  {
    id: 1,
    title: "Kundan Heritage",
    slug: "kundan-heritage",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1000",
    description: "Traditional Kundan work inspired by royal palace artistry, passed through generations.",
  },
  {
    id: 2,
    title: "Meenakari Modern",
    slug: "meenakari-modern",
    image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=1000",
    description: "Contemporary Meenakari designs with vibrant enamel work and clean minimalist lines.",
  },
  {
    id: 3,
    title: "Bridal Shehnai",
    slug: "bridal-shehnai",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=1000",
    description: "Exquisite bridal collection celebrating Indian weddings with diamonds and pearls.",
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Surana Kundan Ring",
    slug: "surana-kundan-ring",
    price: 24500,
    description: "Hand-crafted 22k gold Kundan ring with emerald, traditional Indian craftsmanship.",
    category: "Rings",
    material: "Gold",
    images: ["https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: true,
  },
  {
    id: 2,
    name: "Motichur Mala",
    slug: "motichur-mala",
    price: 18500,
    description: "Pearl strand necklace with 22k gold beads, inspired by Mughal designs.",
    category: "Necklaces",
    material: "Pearl",
    images: ["https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: true,
  },
  {
    id: 3,
    name: "Kali Jadi Studs",
    slug: "kali-jadi-studs",
    price: 8500,
    description: "Black onyx studs set in 22k gold, traditional Jadi style for everyday elegance.",
    category: "Earrings",
    material: "Gold",
    images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: false,
  },
  {
    id: 4,
    name: "Bangle Suvarnam",
    slug: "bangle-suvarnam",
    price: 42000,
    description: "22k gold bangle with traditional border design, perfect for festivals and celebrations.",
    category: "Bracelets",
    material: "Gold",
    images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: true,
  },
  {
    id: 5,
    name: "Hira Chandni Hoops",
    slug: "hira-chandni-hoops",
    price: 85000,
    description: "Diamond-studded hoops with ethical sourcing, celestial inspired design.",
    category: "Earrings",
    material: "Diamond",
    images: ["https://images.unsplash.com/photo-1596944924616-b0e1217e5d2a?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: false,
  },
  {
    id: 6,
    name: "Gulab Pendant",
    slug: "gulab-pendant",
    price: 15000,
    description: "Rose gold pendant with floral motifs, inspired by traditional Indian miniature art.",
    category: "Necklaces",
    material: "Rose Gold",
    images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1000"],
    isFeatured: false,
  }
];

export const MOCK_BLOGS: Blog[] = [
  {
    id: 1,
    title: "Kundan Ki Kala: Art of Stone Setting",
    slug: "kundan-ki-kala",
    content: "Discover the ancient art of Kundan, where stones are carefully set in 22k gold without any adhesive. This traditional Indian jewelry-making technique dates back to the Mughal era and remains a testament to skilled craftsmanship.",
    date: "October 12, 2024",
    image: "https://images.unsplash.com/photo-1509319117193-518da7277289?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 2,
    title: "Meenakari: The Art of Enamel Painting",
    slug: "meenakari-art",
    content: "Meenakari is a centuries-old technique where vibrant enamels are fused onto precious metals. Originally from Persia, this art form was perfected in cities like Jaipur and Varanasi, creating stunning colorful jewelry pieces.",
    date: "September 28, 2024",
    image: "https://images.unsplash.com/photo-1522125670776-3c7abb882bc2?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 3,
    title: "Behind the Anvil: Indian Artisan Heritage",
    slug: "artisan-heritage",
    content: "Step into the workshops of Jaipur and Delhi where master craftsmen continue traditions passed down through generations. Each piece is a labor of love, combining precious metals with intricate techniques refined over centuries.",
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
