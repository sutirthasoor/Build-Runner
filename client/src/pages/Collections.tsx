import { useCollections } from "@/hooks/use-collections";
import { CollectionCard } from "@/components/CollectionCard";

export default function Collections() {
  const { data: collections, isLoading } = useCollections();

  if (isLoading) return <div className="h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container-wide">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="font-serif text-5xl mb-6">Our Collections</h1>
          <p className="text-muted-foreground font-light leading-relaxed">
            Each collection tells a unique story, inspired by art, nature, and the celestial bodies above. 
            Explore our curated series of timeless elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections?.map((collection, idx) => (
            <CollectionCard key={collection.id} collection={collection} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
