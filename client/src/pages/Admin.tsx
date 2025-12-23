import { Link } from "wouter";
import { ShieldAlert } from "lucide-react";

export default function Admin() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="text-center p-8 max-w-md">
        <ShieldAlert className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
        <h1 className="font-serif text-3xl mb-4">Admin Panel</h1>
        <p className="text-muted-foreground mb-8">
          The administration dashboard is currently under development for Phase 2. 
          Please check back later for inventory management and order processing features.
        </p>
        <Link href="/">
          <span className="btn-outline cursor-pointer bg-white">Return Home</span>
        </Link>
      </div>
    </div>
  );
}
