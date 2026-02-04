"use client";
import { motion } from "framer-motion";
import { Code2, Layers, Brain, Server, Palette, Headphones } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "Complete web applications from database architecture to polished user interfaces.",
  },
  {
    icon: Layers,
    title: "Next.js Applications",
    description: "Fast, SEO-optimized apps with server-side rendering and modern React patterns.",
  },
  {
    icon: Brain,
    title: "AI Integration",
    description: "Integrate OpenAI, Gemini, and custom models to add intelligence to your product.",
  },
  {
    icon: Server,
    title: "API Development",
    description: "Robust REST and GraphQL APIs with secure authentication and documentation.",
  },
  {
    icon: Palette,
    title: "Custom Solutions",
    description: "Tailored web applications designed specifically for your business needs.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    description: "Maintenance, updates, and optimization to keep your product running smoothly.",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-16 md:py-20 relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Divider Line */}
        <div className="mb-16 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Services
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mt-3 max-w-lg">
            Everything you need to launch your product
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
