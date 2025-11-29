import { motion } from "framer-motion";
import { 
  FaReact, FaAngular, FaJs, FaHtml5, FaCss3Alt, FaNodeJs 
} from "react-icons/fa";
import { 
  SiTypescript, SiNextdotjs, SiFirebase, SiRedux 
} from "react-icons/si";
import { Monitor, Tv, Smartphone, AppWindow } from "lucide-react";

const skills = [
  { name: "React", icon: FaReact, color: "text-blue-400" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-foreground" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
  { name: "Angular", icon: FaAngular, color: "text-red-500" },
  { name: "Firebase", icon: SiFirebase, color: "text-yellow-500" },
  { name: "WebOS", icon: Tv, color: "text-pink-500" },
  { name: "Tizen OS", icon: Monitor, color: "text-blue-400" },
  { name: "Redux Toolkit", icon: SiRedux, color: "text-purple-500" },
  { name: "Smart TV Apps", icon: AppWindow, color: "text-green-500" },
  { name: "OTT Platforms", icon: Smartphone, color: "text-indigo-500" },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 bg-secondary/30 dark:bg-secondary/10 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-3xl" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-3xl" />
      </div>

      <div className="container px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Technical Arsenal</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Specialized in building high-performance applications across Web, Smart TV, and Mobile platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:shadow-xl hover:shadow-blue-500/5 transition-all group cursor-pointer"
            >
              <div className={`p-4 rounded-full bg-secondary/50 group-hover:bg-background transition-colors ${skill.color}`}>
                <skill.icon size={32} />
              </div>
              <span className="font-medium text-sm md:text-base">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
