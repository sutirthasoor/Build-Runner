import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-foreground text-white py-16 md:py-24">
      <div className="container-wide grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <Link href="/">
            <span className="font-serif text-2xl font-bold tracking-widest cursor-pointer uppercase block mb-6">
              LUMIÈRE
            </span>
          </Link>
          <p className="text-gray-400 font-light text-sm leading-relaxed max-w-xs">
            Crafting timeless elegance since 1985. We believe in sustainable luxury and ethical sourcing for every gemstone we touch.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-200">Shop</h4>
          <ul className="space-y-4 text-sm font-light text-gray-400">
            <li><Link href="/products?category=Rings"><span className="hover:text-primary transition-colors cursor-pointer">Rings</span></Link></li>
            <li><Link href="/products?category=Necklaces"><span className="hover:text-primary transition-colors cursor-pointer">Necklaces</span></Link></li>
            <li><Link href="/products?category=Earrings"><span className="hover:text-primary transition-colors cursor-pointer">Earrings</span></Link></li>
            <li><Link href="/collections"><span className="hover:text-primary transition-colors cursor-pointer">Collections</span></Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-200">Support</h4>
          <ul className="space-y-4 text-sm font-light text-gray-400">
            <li><span className="hover:text-primary transition-colors cursor-pointer">Care Guide</span></li>
            <li><span className="hover:text-primary transition-colors cursor-pointer">Shipping & Returns</span></li>
            <li><span className="hover:text-primary transition-colors cursor-pointer">FAQ</span></li>
            <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Contact Us</span></Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-200">Newsletter</h4>
          <p className="text-gray-400 font-light text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
          <div className="flex border-b border-gray-600 pb-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-transparent w-full text-white placeholder-gray-500 focus:outline-none font-light text-sm"
            />
            <button className="text-xs uppercase tracking-widest hover:text-primary transition-colors">Join</button>
          </div>
        </div>
      </div>
      
      <div className="container-wide mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-light">
        <p>&copy; {new Date().getFullYear()} Lumière Jewellery. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
          <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
