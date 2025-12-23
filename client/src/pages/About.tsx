import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container-wide max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="font-serif text-5xl md:text-6xl mb-8">Our Heritage</h1>
          <p className="text-xl font-light text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Founded in 1985, Lumière has been a beacon of craftsmanship and elegance, redefining luxury for the modern era.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="aspect-[4/5] bg-gray-100"
          >
            <img 
              src="https://pixabay.com/get/ga91e73c5afb76b1b5fbb4df3bfe1e84826c52a35565787328a203a8e9d32face16d817ceb7f82540aa485f87f765a55a3318de158984f66c6ceab07ea46b09aa_1280.jpg" 
              alt="Our Workshop" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="flex flex-col justify-center p-8 md:p-12 bg-[#F8F5F2]">
            <h3 className="font-serif text-3xl mb-6">Handcrafted Excellence</h3>
            <p className="text-muted-foreground font-light leading-relaxed mb-6">
              Our atelier is home to master artisans who have dedicated their lives to the art of jewellery making. Every diamond is set by hand, every curve polished to perfection. We believe in slow fashion—creating heirlooms that will be cherished for generations.
            </p>
            <p className="text-muted-foreground font-light leading-relaxed">
              We source our materials ethically, ensuring that beauty does not come at the cost of our planet or its people. From conflict-free diamonds to recycled gold, sustainability is at the heart of our practice.
            </p>
          </div>
        </div>

        {/* Stats / Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center mb-24 border-y border-border py-16">
          <div>
            <h4 className="font-serif text-2xl mb-2">Ethical Sourcing</h4>
            <p className="text-sm text-muted-foreground font-light">100% Conflict-free stones</p>
          </div>
          <div>
            <h4 className="font-serif text-2xl mb-2">Artisan Made</h4>
            <p className="text-sm text-muted-foreground font-light">Handcrafted in Paris</p>
          </div>
          <div>
            <h4 className="font-serif text-2xl mb-2">Lifetime Warranty</h4>
            <p className="text-sm text-muted-foreground font-light">Quality guaranteed forever</p>
          </div>
        </div>

        {/* Founder */}
        <div className="text-center max-w-3xl mx-auto">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" 
            alt="Founder" 
            className="w-24 h-24 rounded-full object-cover mx-auto mb-6 grayscale"
          />
          <blockquote className="font-serif text-2xl italic mb-6">
            "Jewellery is the most personal form of art. It touches the skin, it marks the moments, it becomes part of the wearer."
          </blockquote>
          <cite className="text-xs uppercase tracking-widest not-italic">— Elena Vance, Founder</cite>
        </div>
      </div>
    </div>
  );
}
