import { motion } from "framer-motion";

const experiences = [
  {
    role: "Software Engineer",
    company: "OTT Platforms",
    period: "Present",
    description: [
      "Building OTT Web & Smart TV Apps using Next.js and Angular.",
      "Implementing hero carousels, grids, sliders and complex UI components.",
      "Optimizing performance for low-end Smart TV devices (Tizen, WebOS).",
      "Designing scalable API adapters and handling complex state management."
    ]
  },
  {
    role: "Frontend Developer Intern",
    company: "Tech Solutions",
    period: "2023 - 2024",
    description: [
      "Assisted in migrating legacy Angular codebase to React.",
      "Developed reusable UI components using Tailwind CSS.",
      "Collaborated with UX designers to implement pixel-perfect designs."
    ]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 md:py-32 bg-secondary/30 dark:bg-secondary/10">
      <div className="container px-6 max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center"
        >
          Experience
        </motion.h2>

        <div className="relative border-l-2 border-border ml-4 md:ml-0 pl-8 md:pl-12 space-y-16">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              <span className="absolute -left-[41px] md:-left-[57px] top-0 flex items-center justify-center w-5 h-5 rounded-full bg-background border-2 border-blue-500 z-10" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold">{exp.role}</h3>
                  <span className="text-blue-500 font-medium">{exp.company}</span>
                </div>
                <span className="text-muted-foreground font-mono mt-1 md:mt-0">{exp.period}</span>
              </div>
              
              <ul className="space-y-3 text-muted-foreground">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-foreground/40 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
