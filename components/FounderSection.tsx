"use client";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";

const founders = [
  {
    name: "Muhammad Ahmed",
    role: "Co-Founder & Developer",
    image: "/ahmed.jpeg",
    skills: ["Next.js", "TypeScript", "React", "AI Integration"],
    email: "balochahmed2030@gmail.com",
    phone: "+92 309 6437946",
    github: "https://github.com/MuhammedAhmed55",
  },
  {
    name: "Abdul Hannan",
    role: "Co-Founder & Developer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
    skills: ["Next.js", "Python", "Laravel", "PostgreSQL"],
    email: "balochahmed2030@gmail.com",
    phone: "+92 312 4527250",
    github: "#",
  },
];

export const FoundersSection = () => {
  return (
    <>
    <div className="mt-16  h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Team
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mt-3 mb-6">
            Meet the founders
          </h2>
          <p className="text-muted-foreground text-lg">
            Passionate developers based in Lahore, Pakistan. We work remotely 
            with clients worldwide.
          </p>
        </motion.div>

        {/* Founders */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {founders.map((founder, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              {/* Image */}
              <div className="relative w-40 h-40 mx-auto mb-6">
                <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-20" />
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="relative w-full h-full rounded-full object-cover border-4 border-border"
                />
              </div>

              {/* Info */}
              <h3 className="font-display text-2xl font-bold mb-1">{founder.name}</h3>
              <p className="text-primary font-medium mb-4">{founder.role}</p>

              {/* Skills */}
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {founder.skills.map((skill, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 text-xs rounded-full bg-secondary text-secondary-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Contact */}
              <div className="text-sm text-muted-foreground space-y-1 mb-4">
                <p>{founder.email}</p>
                <p>{founder.phone}</p>
              </div>

              {/* Social */}
              <div className="flex justify-center gap-3">
                <a
                  href={`mailto:${founder.email}`}
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href={founder.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};
