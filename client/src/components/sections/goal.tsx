import { motion } from "framer-motion";
import { Globe, MapPin, TrendingUp } from "lucide-react";

export const Goal = () => {
  return (
    <section className="py-24 container px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-card rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto border border-blue-500/10 bg-gradient-to-b from-blue-50/50 to-transparent dark:from-blue-900/10 dark:to-transparent"
      >
        <div className="w-16 h-16 mx-auto bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 mb-8">
          <Globe size={32} />
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Next Goal: Germany 🇩🇪</h2>
        <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          Targeting a move to Germany within 2 years to contribute to world-class engineering teams as a Full-Stack Engineer.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-6 rounded-2xl bg-background/50 border border-border">
            <TrendingUp className="mb-4 text-green-500" />
            <h4 className="font-bold mb-2">Career Growth</h4>
            <p className="text-sm text-muted-foreground">Transitioning to Full-Stack mastery with Node.js & Cloud Architecture.</p>
          </div>
          <div className="p-6 rounded-2xl bg-background/50 border border-border">
            <MapPin className="mb-4 text-red-500" />
            <h4 className="font-bold mb-2">Relocation Plan</h4>
            <p className="text-sm text-muted-foreground">Learning German (A1/A2) and understanding the European tech ecosystem.</p>
          </div>
          <div className="p-6 rounded-2xl bg-background/50 border border-border">
            <Globe className="mb-4 text-blue-500" />
            <h4 className="font-bold mb-2">Global Impact</h4>
            <p className="text-sm text-muted-foreground">Building scalable solutions for international users and diverse markets.</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
