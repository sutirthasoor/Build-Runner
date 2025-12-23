import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/data";

export function useCollections() {
  return useQuery({
    queryKey: ["collections"],
    queryFn: api.collections.list,
  });
}

export function useCollection(slug: string) {
  return useQuery({
    queryKey: ["collections", slug],
    queryFn: () => api.collections.get(slug),
    enabled: !!slug,
  });
}
