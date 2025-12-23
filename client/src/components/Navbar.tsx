import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop" },
    { href: "/collections", label: "Collections" },
    { href: "/blogs", label: "Journal" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          scrolled || isOpen
            ? "bg-white/95 backdrop-blur-md py-4 border-border"
            : "bg-transparent py-6 border-transparent"
        )}
      >
        <div className="container-wide flex items-center justify-between">
          <Link href="/" className="z-50">
            <span className="font-serif text-2xl font-bold tracking-widest text-foreground cursor-pointer uppercase">
              LUMIÈRE
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={cn(
                  "text-xs uppercase tracking-widest font-medium cursor-pointer hover:text-primary transition-colors",
                  location === link.href ? "text-primary border-b border-primary pb-1" : "text-foreground"
                )}>
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-6 z-50">
            <button className="text-foreground hover:text-primary transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button
              className="md:hidden text-foreground"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-40 md:hidden pt-24 px-6"
          >
            <div className="flex flex-col space-y-6">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span 
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-2xl font-serif cursor-pointer hover:text-primary transition-colors block border-b border-border pb-4",
                      location === link.href ? "text-primary" : "text-foreground"
                    )}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
              <div className="pt-8">
                <Link href="/admin">
                  <span className="text-sm text-muted-foreground cursor-pointer" onClick={() => setIsOpen(false)}>
                    Admin Access
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
