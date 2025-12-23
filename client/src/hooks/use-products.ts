import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/data";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: api.products.list,
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["products", slug],
    queryFn: () => api.products.get(slug),
    enabled: !!slug,
  });
}

export function useFeaturedProducts() {
  return useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      const all = await api.products.list();
      return all.filter(p => p.isFeatured);
    }
  });
}
