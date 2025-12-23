import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/data";

export function useBlogs() {
  return useQuery({
    queryKey: ["blogs"],
    queryFn: api.blogs.list,
  });
}

export function useBlog(slug: string) {
  return useQuery({
    queryKey: ["blogs", slug],
    queryFn: () => api.blogs.get(slug),
    enabled: !!slug,
  });
}
