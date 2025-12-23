import { useBlogs } from "@/hooks/use-blogs";
import { BlogCard } from "@/components/BlogCard";

export default function Blogs() {
  const { data: blogs, isLoading } = useBlogs();

  if (isLoading) return <div className="h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container-wide max-w-4xl mx-auto">
        <div className="text-center mb-20 border-b pb-12">
          <span className="text-xs uppercase tracking-widest text-primary block mb-4">The Journal</span>
          <h1 className="font-serif text-5xl md:text-6xl mb-6">Stories & Style</h1>
          <p className="text-muted-foreground font-light max-w-xl mx-auto">
            Musings on design, craftsmanship, and the art of living beautifully.
          </p>
        </div>

        <div className="space-y-20">
          {blogs?.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </div>
  );
}
