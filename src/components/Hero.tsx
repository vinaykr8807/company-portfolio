import { motion, useScroll, useTransform } from "framer-motion";
import profileImg from "@/assets/profile-2026.png";
import smartbridgeImg from "@/assets/smartbridge-transparent.png";
import { useRef } from "react";

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y: y1, opacity }} className="parallax-layer">
        <div className="blob blob-primary w-96 h-96 -top-20 -left-20 animate-pulse-glow" />
        <div className="blob blob-secondary w-80 h-80 top-1/3 right-0 animate-pulse-glow" style={{ animationDelay: "2s" }} />
        <div className="blob blob-accent w-64 h-64 bottom-20 left-1/4 animate-pulse-glow" style={{ animationDelay: "4s" }} />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ y: y2 }}
          className="flex-1 text-center lg:text-left"
        >
          <img
            src={smartbridgeImg}
            alt="SmartBridge logo"
            className="w-44 sm:w-52 md:w-60 mb-6 mx-auto lg:mx-0"
          />
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-muted-foreground mb-4">
            ML Intern
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6 text-foreground">
            Machine Learning Intern &{" "}
            <span className="gradient-text">AI Enthusiast</span>
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground mb-10 leading-relaxed">
            Building practical machine learning solutions and AI-powered applications
            with a focus on real-world impact, experimentation, and continuous learning.
          </p>

        </motion.div>

        {/* Profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-shrink-0"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary via-secondary to-accent opacity-60 blur-lg" />
            <img
              src={profileImg}
              alt="Vinay Kumar"
              className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full object-cover object-[center_15%] border-2 border-border shadow-2xl"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-primary" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
