"use client";

import { motion } from "framer-motion";
import { Code, Smartphone, Users, Lightbulb } from "lucide-react";

const stats = [
  { icon: Code, label: "Projects Completed", value: "15+" },
  { icon: Smartphone, label: "Mobile Apps", value: "10+" },
  { icon: Users, label: "Happy Clients", value: "8+" },
  { icon: Lightbulb, label: "Years Experience", value: "3+" },
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover my journey, passion, and the drive that fuels my work in mobile development
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div variants={itemVariants}>
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-red-500/20 to-black/20 rounded-2xl flex items-center justify-center">
                  <div className="text-6xl gradient-text font-bold">MSA</div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-red-500 rounded-full flex items-center justify-center">
                  <Smartphone className="h-8 w-8 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">
                  Passionate Mobile Developer
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Hi! I&apos;m Mohammed Saleh Alhayashi, a dedicated mobile programmer with a passion for creating 
                  innovative and user-friendly mobile applications. I specialize in developing cross-platform 
                  solutions that deliver exceptional user experiences.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  My journey in mobile development started with a curiosity about how apps work and evolved 
                  into a professional career focused on pushing the boundaries of what&apos;s possible in mobile technology.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I believe in writing clean, efficient code and staying updated with the latest industry trends 
                  and best practices. My goal is to create applications that not only meet technical requirements 
                  but also provide meaningful solutions to real-world problems.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <span className="px-4 py-2 bg-red-500/10 text-red-500 rounded-lg text-sm font-medium">
                  Mobile Development
                </span>
                <span className="px-4 py-2 bg-red-500/10 text-red-500 rounded-lg text-sm font-medium">
                  Cross-Platform
                </span>
                <span className="px-4 py-2 bg-red-500/10 text-red-500 rounded-lg text-sm font-medium">
                  UI/UX Design
                </span>
                <span className="px-4 py-2 bg-red-500/10 text-red-500 rounded-lg text-sm font-medium">
                  Problem Solving
                </span>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-red-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-red-500 group-hover:text-white transition-colors">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
