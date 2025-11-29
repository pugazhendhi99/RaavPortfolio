import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import project1Img from "@assets/generated_images/modern_streaming_web_app_interface.png";
import project2Img from "@assets/generated_images/smart_tv_application_interface.png";
import project3Img from "@assets/generated_images/abstract_developer_template_concept.png";

const projects = [
  {
    title: "Aha OTT Web App",
    category: "Next.js • TypeScript • Redux",
    description: "A high-performance streaming platform featuring dynamic carousels, infinite scroll, and a custom adapter pattern for seamless data integration.",
    details: "Built with Next.js and TypeScript, this project handles millions of users. Features include a Redux Global Store for state management, a custom Config API Integration, and the AhaAdapter pattern for normalizing nested data structures from various backend sources.",
    tech: ["Next.js", "TypeScript", "Redux", "SCSS Modules"],
    image: project1Img,
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "Aha Smart TV App",
    category: "Angular • WebOS • Tizen",
    description: "Optimized Smart TV application with remote-based navigation, shimmer skeletons, and high-performance card carousels for low-end devices.",
    details: "Developed for WebOS and Tizen, focusing on extreme performance optimization. Implemented spatial navigation for remote controls, memory management for low-end devices, and a custom storefront UI upgrade.",
    tech: ["Angular", "WebOS", "Tizen", "RxJS"],
    image: project2Img,
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Mini OTT Template",
    category: "Angular CLI • Architecture",
    description: "A production-ready boilerplate for OTT applications with reusable modules, component architecture, and full CI/CD setup.",
    details: "A comprehensive starter kit for OTT apps. Includes a pre-configured component structure, reusable modules for common OTT patterns (Sliders, Grids, Players), and a full Angular CLI setup.",
    tech: ["Angular CLI", "SASS", "Jasmine", "Karma"],
    image: project3Img,
    color: "from-purple-500/20 to-pink-500/20",
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: index * 0.1 }}
          className="group relative rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/10 shadow-xl cursor-pointer transform transition-transform hover:scale-[1.01]"
        >
          <div className="flex flex-col lg:grid lg:grid-cols-2 h-full">
            <div className="relative h-[250px] lg:h-auto lg:min-h-[500px] order-1 lg:order-2 overflow-hidden bg-gradient-to-br w-full">
               <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
               <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-4 md:inset-8 lg:inset-12 rounded-xl overflow-hidden shadow-2xl"
              >
                 <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center order-2 lg:order-1 relative z-10 h-full">
              <span className="text-blue-500 font-medium tracking-wider text-sm uppercase mb-4">{project.category}</span>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 leading-tight group-hover:text-blue-500 transition-colors">{project.title}</h3>
              <p className="text-muted-foreground text-base md:text-lg mb-8 leading-relaxed line-clamp-3 md:line-clamp-none">
                {project.description}
              </p>
              
              <div className="flex gap-4 mt-auto lg:mt-0">
                <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:opacity-80 transition-opacity text-sm md:text-base">
                  View Details <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-[90vw] bg-background/95 backdrop-blur-xl border-white/10 p-0 overflow-hidden rounded-3xl">
        <div className="relative h-[200px] md:h-[300px] w-full overflow-hidden">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          <DialogTitle className="absolute bottom-6 left-6 text-2xl md:text-3xl font-bold text-foreground">{project.title}</DialogTitle>
        </div>
        <div className="p-6 md:p-8 max-h-[60vh] overflow-y-auto">
          <DialogDescription className="text-base md:text-lg text-muted-foreground mb-6">
            {project.details}
          </DialogDescription>
          
          <div className="mb-8">
            <h4 className="font-bold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
             <a href="#" className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors">
                Live Demo <ArrowUpRight size={18} />
             </a>
             <a href="#" className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-border hover:bg-secondary transition-colors">
                View Code <Github size={18} />
             </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 container px-6">
      <div className="mb-12 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">Featured Work</h2>
        <p className="text-muted-foreground text-lg md:text-xl">Selected projects from my journey in OTT development.</p>
      </div>

      <div className="flex flex-col gap-12 md:gap-20">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};
