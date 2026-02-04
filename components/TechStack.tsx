"use client";
import { motion } from "framer-motion";
import { Marquee } from "@/components/ui/marquee";

const technologies = [
  { name: "Next.js", icon: "⚡" },
  { name: "React", icon: "⚛️" },
  { name: "TypeScript", icon: "📘" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Framer Motion", icon: "🎬" },
  { name: "Node.js", icon: "🟢" },
  { name: "Python", icon: "🐍" },
  { name: "Flask", icon: "🧪" },
  { name: "Laravel", icon: "🔺" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Supabase", icon: "⚡" },
  { name: "Prisma", icon: "💎" },
  { name: "OpenAI", icon: "🤖" },
  { name: "Gemini", icon: "✨" },
  { name: "Vapi", icon: "🎙️" },
  { name: "Stripe", icon: "💳" },
  { name: "Clerk", icon: "🔐" },
  { name: "NextAuth", icon: "🔑" },
];

const TechCard = ({ name, icon }: { name: string; icon: string }) => {
  return (
    <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-card border border-border hover:border-primary/30 hover:bg-card/80 transition-all duration-300 shadow-sm hover:shadow-md">
      <span className="text-xl">{icon}</span>
      <span className="font-medium text-foreground whitespace-nowrap">{name}</span>
    </div>
  );
};

export const TechStackSection = () => {
  const firstRow = technologies.slice(0, Math.ceil(technologies.length / 2));
  const secondRow = technologies.slice(Math.ceil(technologies.length / 2));

  return (
    <>
      <div className="my-16 h-[1px] w-full bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent" />
      <section className="py-16 md:py-24 overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Tech Stack
            </motion.span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
              Technologies we master
            </h2>
            <p className="text-muted-foreground mt-4 max-w-md mx-auto">
              Building with modern tools for fast, scalable, and maintainable applications.
            </p>
          </motion.div>
        </div>

        {/* Marquee rows */}
        <div className="relative space-y-6">
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

          <Marquee pauseOnHover className="[--duration:30s] [--gap:1rem]">
            {firstRow.map((tech) => (
              <TechCard key={tech.name} {...tech} />
            ))}
          </Marquee>

          <Marquee reverse pauseOnHover className="[--duration:30s] [--gap:1rem]">
            {secondRow.map((tech) => (
              <TechCard key={tech.name} {...tech} />
            ))}
          </Marquee>
        </div>
      </section>
    </>
  );
};
