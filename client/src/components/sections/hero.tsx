import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import heroBg from "@assets/generated_images/abstract_apple-style_glass_wave_background.png";

const TiltCard = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXFromCenter = e.clientX - rect.left - width / 2;
    const mouseYFromCenter = e.clientY - rect.top - height / 2;
    x.set(mouseXFromCenter / 25);
    y.set(mouseYFromCenter / 25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const rotateX = useTransform(mouseY, (newY) => newY * -1); // Invert Y for natural tilt
  const rotateY = useTransform(mouseX, (newX) => newX);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden perspective-1000 pt-20 md:pt-0">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <motion.img 
          src={heroBg} 
          alt="Abstract Background" 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.15 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
          className="w-full h-full object-cover opacity-80 dark:opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        
        {/* Subtle Particles/floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           {[...Array(5)].map((_, i) => (
             <motion.div
               key={i}
               className="absolute bg-white/10 dark:bg-white/5 rounded-full blur-3xl"
               style={{
                 width: Math.random() * 300 + 100,
                 height: Math.random() * 300 + 100,
                 left: `${Math.random() * 100}%`,
                 top: `${Math.random() * 100}%`,
               }}
               animate={{
                 y: [0, Math.random() * 100 - 50],
                 x: [0, Math.random() * 100 - 50],
                 opacity: [0.3, 0.6, 0.3],
               }}
               transition={{
                 duration: Math.random() * 10 + 10,
                 repeat: Infinity,
                 repeatType: "reverse",
               }}
             />
           ))}
        </div>
      </motion.div>

      {/* Content */}
      <div className="container px-6 z-10 relative flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ perspective: "1000px" }}
          className="max-w-4xl mx-auto text-center w-full"
        >
          <TiltCard className="glass-card p-6 md:p-12 rounded-3xl border-white/20 shadow-2xl mb-8 inline-block transform-gpu w-full">
            <h2 className="text-base md:text-xl font-medium text-blue-500 mb-4 tracking-wide uppercase">
              Hi, I'm Raavan
            </h2>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/50 leading-tight sm:leading-tight md:leading-tight">
              I build modern <br /> OTT experiences.
            </h1>
            <p className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              React • Next.js • Angular • Smart TV Apps • TypeScript
            </p>
          </TiltCard>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mt-4 md:mt-8 w-full px-4 md:px-0">
            <Magnetic>
              <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-foreground text-background font-medium text-lg hover:opacity-90 transition-opacity shadow-lg shadow-foreground/20">
                View My Work
              </button>
            </Magnetic>
            <Magnetic>
              <button className="w-full sm:w-auto px-8 py-4 rounded-full glass font-medium text-lg hover:bg-white/80 dark:hover:bg-black/80 transition-colors">
                Download Resume
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-sm font-medium tracking-widest uppercase text-[10px]">Scroll</span>
        <ArrowDown className="animate-bounce w-4 h-4" />
      </motion.div>
    </section>
  );
};
