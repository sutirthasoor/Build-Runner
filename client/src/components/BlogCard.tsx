import { Blog } from "@shared/schema";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <Link href={`/blogs/${blog.slug}`}>
      <motion.div 
        className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
          <img 
            src={blog.image || ""} 
            alt={blog.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        
        <div className="space-y-4 pr-4">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">{blog.date}</span>
          <h3 className="font-serif text-2xl md:text-3xl text-foreground group-hover:text-primary transition-colors leading-tight">
            {blog.title}
          </h3>
          <p className="text-sm font-light text-muted-foreground line-clamp-3 leading-relaxed">
            {blog.content}
          </p>
          <div className="flex items-center text-xs uppercase tracking-widest font-medium mt-4 group-hover:translate-x-2 transition-transform duration-300">
            Read Article <ArrowRight className="ml-2 w-3 h-3" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
