"use client"
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CTASection = () => {
  return (
    <>
    <div className="mb-16 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />
    <section className="py-16 md:py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6">
            Ready to build{" "}
            <span className="text-gradient">something great?</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg mx-auto">
            Let's discuss your project and see how we can bring your vision to life.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="default" size="lg" asChild>
              <a href="#contact" className="group">
                Start your project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="mailto:balochahmed2030@gmail.com">Schedule a call</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
    </>
  );
};
