"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Goat Notes",
    description: "AI-powered note-taking app with intelligent organization and automated summarization.",
    image: "/goat.png",
    tech: ["Next.js", "Gemini AI", "TypeScript"],
    liveUrl: "https://gemini-ai-clone-neon.vercel.app/",
    repoUrl: null,
  },
  {
    title: "Portfolio",
    description: "Modern portfolio with smooth animations and interactive elements.",
    image: "/portfolio2.png",
    tech: ["Next.js", "Framer Motion", "Tailwind"],
    liveUrl: "https://profolio-three-kohl.vercel.app/",
    repoUrl: null,
  },
  {
    title: "Swapify",
    description: "Project marketplace for developers to exchange and collaborate.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    tech: ["Next.js", "PostgreSQL", "Prisma"],
    liveUrl: null,
    repoUrl: "https://github.com/MuhammedAhmed55/swapify",
  },
  {
    title: "JSM Converso",
    description: "AI voice platform with advanced speech recognition.",
    image: "/jsm.png",
    tech: ["Next.js", "Vapi", "OpenAI"],
    liveUrl: null,
    repoUrl: "https://github.com/MuhammedAhmed55/JSM_SASS_APP",
  },
];

export const ProjectsSection = () => {
  return (<>
    <div className="mb-16 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />
    <section id="projects" className="py-16 md:py-20 relative">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              Work
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold mt-3">
              Selected projects
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            A collection of our recent work, from AI-powered apps to full-stack platforms.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-background border border-border hover:border-primary/20 transition-colors"
            >
              {/* Image */}
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h3 className="font-display text-xl md:text-2xl font-semibold mb-3">
                  {project.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground mb-6">
                  {project.description}
                </p>

                {/* Tech */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  {project.liveUrl && (
                    <Button variant="default" size="sm" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        View Live
                      </a>
                    </Button>
                  )}
                  {project.repoUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        Source
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};
