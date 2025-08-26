"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-black/20 dark:from-red-500/20 dark:to-white/5" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="inline-block px-4 py-2 bg-red-500/10 text-red-500 rounded-full text-sm font-medium mb-4">
              Welcome to my portfolio
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Hello, I&apos;m{" "}
            <span className="gradient-text">Mohammed Saleh</span>
          </motion.h1>

          <motion.h2
            variants={fadeInUp}
            className="text-2xl md:text-3xl text-muted-foreground mb-6"
          >
            Mobile Programmer & App Developer
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Passionate about creating innovative mobile applications that deliver exceptional user experiences. 
            Specializing in cutting-edge technologies and modern development practices.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <button className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2 group">
              <Download className="h-5 w-5 group-hover:scale-110 transition-transform" />
              Download CV
            </button>
            <a
              href="#contact"
              className="px-8 py-4 border border-border hover:bg-accent rounded-lg font-medium transition-colors"
            >
              Let&apos;s Talk
            </a>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex justify-center gap-6 mb-12"
          >
            <a
              href="mailto:mohammed@example.com"
              className="p-3 bg-secondary hover:bg-accent rounded-lg transition-colors group"
              title="Send me an email"
              aria-label="Send me an email"
            >
              <Mail className="h-6 w-6 group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://linkedin.com/in/mohammed-saleh"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-secondary hover:bg-accent rounded-lg transition-colors group"
              title="View my LinkedIn profile"
              aria-label="View my LinkedIn profile"
            >
              <Linkedin className="h-6 w-6 group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://github.com/mohammed-saleh"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-secondary hover:bg-accent rounded-lg transition-colors group"
              title="View my GitHub profile"
              aria-label="View my GitHub profile"
            >
              <Github className="h-6 w-6 group-hover:scale-110 transition-transform" />
            </a>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="animate-bounce"
          >
            <a 
              href="#about" 
              className="inline-block p-2 text-muted-foreground hover:text-primary transition-colors"
              title="Scroll to About section"
              aria-label="Scroll to About section"
            >
              <ArrowDown className="h-6 w-6" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
