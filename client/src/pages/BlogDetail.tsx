import { useBlog } from "@/hooks/use-blogs";
import { useParams } from "wouter";

export default function BlogDetail() {
  const params = useParams();
  const slug = params.slug || "";
  const { data: blog, isLoading } = useBlog(slug);

  if (isLoading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!blog) return <div className="h-screen flex items-center justify-center">Post not found</div>;

  return (
    <div className="min-h-screen pt-32 pb-24">
      <article className="max-w-3xl mx-auto px-6">
        <header className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-muted-foreground mb-4 block">{blog.date}</span>
          <h1 className="font-serif text-4xl md:text-5xl leading-tight mb-8">{blog.title}</h1>
          <div className="aspect-[16/9] w-full bg-gray-100 overflow-hidden mb-8">
            <img src={blog.image || ""} alt={blog.title} className="w-full h-full object-cover" />
          </div>
        </header>

        <div className="prose prose-lg prose-headings:font-serif prose-p:font-light prose-p:text-muted-foreground max-w-none">
          <p className="lead text-xl text-foreground font-normal">{blog.content}</p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <h3>The Craftsmanship</h3>
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
        </div>
      </article>
    </div>
  );
}
