import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { api } from "@/lib/data";
import { InsertContact } from "@shared/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    }
  });

  const mutation = useMutation({
    mutationFn: api.contact.submit,
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for contacting us. We will get back to you shortly.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: InsertContact) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#F8F5F2]">
      <div className="container-wide max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Info */}
        <div className="flex flex-col justify-center">
          <span className="text-xs uppercase tracking-widest text-primary mb-4">Get in touch</span>
          <h1 className="font-serif text-5xl mb-8">We'd love to hear from you</h1>
          <p className="text-muted-foreground font-light mb-12 max-w-md">
            Whether you have a question about a piece, need assistance with an order, or simply want to say hello, our team is here to help.
          </p>
          
          <div className="space-y-8">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Visit Us</h4>
              <p className="font-light text-muted-foreground">12 Place Vendôme<br />75001 Paris, France</p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Email</h4>
              <p className="font-light text-muted-foreground">concierge@lumiere.com</p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Phone</h4>
              <p className="font-light text-muted-foreground">+33 1 23 45 67 89</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-8 md:p-12 shadow-sm">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-widest font-bold mb-2 block">Name</label>
              <input 
                {...form.register("name")}
                className="w-full bg-gray-50 border-0 border-b border-gray-200 px-4 py-3 focus:ring-0 focus:border-primary transition-colors font-light"
                placeholder="Your full name"
              />
              {form.formState.errors.name && <p className="text-red-500 text-xs mt-1">{form.formState.errors.name.message}</p>}
            </div>
            
            <div>
              <label className="text-xs uppercase tracking-widest font-bold mb-2 block">Email</label>
              <input 
                {...form.register("email")}
                className="w-full bg-gray-50 border-0 border-b border-gray-200 px-4 py-3 focus:ring-0 focus:border-primary transition-colors font-light"
                placeholder="your@email.com"
              />
              {form.formState.errors.email && <p className="text-red-500 text-xs mt-1">{form.formState.errors.email.message}</p>}
            </div>

            <div>
              <label className="text-xs uppercase tracking-widest font-bold mb-2 block">Message</label>
              <textarea 
                {...form.register("message")}
                rows={5}
                className="w-full bg-gray-50 border-0 border-b border-gray-200 px-4 py-3 focus:ring-0 focus:border-primary transition-colors font-light resize-none"
                placeholder="How can we help?"
              />
              {form.formState.errors.message && <p className="text-red-500 text-xs mt-1">{form.formState.errors.message.message}</p>}
            </div>

            <button 
              type="submit" 
              disabled={mutation.isPending}
              className="btn-primary w-full disabled:opacity-50"
            >
              {mutation.isPending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
