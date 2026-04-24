'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

// Placeholder projects since CV didn't define any
const projectData = [
  {
    title: "Project Alpha",
    description: "A high-performance interactive 3D dashboard built with Next.js, Three.js, and Framer Motion.",
    tags: ["React", "Three.js", "TailwindCSS"],
    github: "#",
    demo: "#"
  },
  {
    title: "TaskFlow Mobile",
    description: "React Native mobile application focusing on high concurrency state management and real-time sync.",
    tags: ["React Native", "Zustand", "Node.js"],
    github: "#",
    demo: "#"
  },
  {
    title: "CMS Streamline",
    description: "Modern headless CMS architecture bridging Strapi with custom internal tooling.",
    tags: ["Strapi", "TypeScript", "Docker"],
    github: "#",
    demo: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="relative w-full py-24 flex flex-col items-center z-10 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected Works</h2>
        <div className="h-1 w-24 bg-primary mx-auto rounded-full mb-6" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {projectData.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            <GlassCard hoverEffect className="flex flex-col h-full p-6">
              <div className="w-full h-48 bg-gradient-to-br from-secondary to-background rounded-lg mb-6 flex items-center justify-center border border-border">
                 <span className="text-4xl text-secondary-foreground opacity-50 font-bold">Image</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
              <p className="text-secondary-foreground flex-grow mb-6">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-md font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-auto border-t border-border pt-4">
                <a href={project.github} className="text-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-semibold">
                  <FaGithub className="w-4 h-4" /> Code
                </a>
                <a href={project.demo} className="text-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-semibold ml-auto">
                  Live Demo <FaExternalLinkAlt className="w-3 h-3" />
                </a>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
