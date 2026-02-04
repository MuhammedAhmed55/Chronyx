"use client"
import { motion } from "framer-motion";
import { Zap, Shield, Code, Brain, HeartHandshake } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Modern Stack",
    description: "Next.js 14, TypeScript, and React for fast, scalable apps.",
  },
  {
    icon: Shield,
    title: "Performance First",
    description: "Optimized applications that scale with your business.",
  },
  {
    icon: Code,
    title: "Clean Code",
    description: "Maintainable, well-documented, production-ready code.",
  },
  {
    icon: Brain,
    title: "AI Expertise",
    description: "Seamless integration with OpenAI, Gemini, and more.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Support",
    description: "Ongoing partnership and consultation for your success.",
  },
];

export const WhyChooseUsSection = () => {
  return (
    <>
      <div className="mt-16 mb-10 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />
      <section className="py-16 md:py-32 relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              Why us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-6">
              We deliver results, not just code
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Our focus is on building products that drive real business outcomes. 
              We combine technical excellence with a deep understanding of your goals.
            </p>
          </motion.div>

          {/* Right - Features */}
          <div className="space-y-4">
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 p-5 rounded-xl bg-background border border-border hover:border-primary/20 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <reason.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground">{reason.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
};
