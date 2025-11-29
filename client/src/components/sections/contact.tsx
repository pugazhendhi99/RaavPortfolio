import { motion } from "framer-motion";
import { Send, Mail, Linkedin, Github } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 container px-6 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-8"
          >
            Let's work <br /> <span className="text-muted-foreground">together.</span>
          </motion.h2>
          
          <p className="text-lg text-muted-foreground mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>

          <div className="space-y-6">
            <a href="mailto:hello@raavan.dev" className="flex items-center gap-4 text-xl font-medium hover:text-blue-500 transition-colors">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <Mail size={20} />
              </div>
              hello@raavan.dev
            </a>
            <div className="flex gap-4">
              <Magnetic>
                <a href="#" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-foreground hover:text-background transition-colors">
                  <Linkedin size={20} />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-foreground hover:text-background transition-colors">
                  <Github size={20} />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 rounded-3xl border border-white/10"
        >
          <form className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium ml-2">Name</label>
              <input 
                type="text" 
                id="name"
                className="w-full px-6 py-4 rounded-xl bg-secondary/50 border border-transparent focus:border-blue-500 focus:bg-background outline-none transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium ml-2">Email</label>
              <input 
                type="email" 
                id="email"
                className="w-full px-6 py-4 rounded-xl bg-secondary/50 border border-transparent focus:border-blue-500 focus:bg-background outline-none transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium ml-2">Message</label>
              <textarea 
                id="message"
                rows={4}
                className="w-full px-6 py-4 rounded-xl bg-secondary/50 border border-transparent focus:border-blue-500 focus:bg-background outline-none transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button type="submit" className="w-full py-4 rounded-xl bg-foreground text-background font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              Send Message <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
