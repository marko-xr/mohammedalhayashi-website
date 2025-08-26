"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ExternalLink, Github, Smartphone } from "lucide-react";

// Placeholder projects - you can replace these with your actual projects
const projects = [
  {
    id: 1,
    title: "E-Commerce Mobile App",
    description: "A complete mobile e-commerce solution with payment integration, user authentication, and real-time inventory management.",
    image: "/api/placeholder/400/300",
    technologies: ["React Native", "Firebase", "Stripe", "Redux"],
    category: "Mobile App",
    link: "#",
    github: "#",
    featured: true
  },
  {
    id: 2,
    title: "Social Media Dashboard",
    description: "Cross-platform mobile app for managing multiple social media accounts with analytics and scheduling features.",
    image: "/api/placeholder/400/300",
    technologies: ["Flutter", "Node.js", "MongoDB", "REST API"],
    category: "Mobile App",
    link: "#",
    github: "#",
    featured: true
  },
  {
    id: 3,
    title: "Fitness Tracking App",
    description: "Personal fitness companion with workout tracking, nutrition logging, and progress visualization.",
    image: "/api/placeholder/400/300",
    technologies: ["Swift", "HealthKit", "Core Data", "Charts"],
    category: "iOS App",
    link: "#",
    github: "#",
    featured: false
  },
  {
    id: 4,
    title: "Food Delivery Platform",
    description: "Multi-vendor food delivery app with real-time tracking, payment processing, and rating system.",
    image: "/api/placeholder/400/300",
    technologies: ["Kotlin", "Firebase", "Google Maps", "PayPal"],
    category: "Android App",
    link: "#",
    github: "#",
    featured: false
  },
  {
    id: 5,
    title: "Task Management Tool",
    description: "Collaborative task management application with team features, file sharing, and deadline tracking.",
    image: "/api/placeholder/400/300",
    technologies: ["React Native", "GraphQL", "PostgreSQL", "AWS"],
    category: "Mobile App",
    link: "#",
    github: "#",
    featured: false
  },
  {
    id: 6,
    title: "Weather Forecast App",
    description: "Beautiful weather application with location-based forecasts, weather alerts, and interactive maps.",
    image: "/api/placeholder/400/300",
    technologies: ["Flutter", "Weather API", "SQLite", "Animations"],
    category: "Mobile App",
    link: "#",
    github: "#",
    featured: false
  }
];

const categories = ["All", "Mobile App", "iOS App", "Android App"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-7xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Showcasing my latest work and applications I&apos;ve built with passion and creativity
            </p>
            
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-red-500 text-white"
                      : "bg-secondary hover:bg-accent text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Featured Projects */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-center">Featured Projects</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.filter(p => p.featured).map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group bg-background border border-border rounded-xl overflow-hidden hover:border-red-500/20 transition-all duration-300"
                >
                  <div className="relative h-48 bg-gradient-to-br from-red-500/20 to-black/20 flex items-center justify-center">
                    <Smartphone className="h-16 w-16 text-red-500/60" />
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-red-500 text-white text-xs rounded-full">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold mb-3">{project.title}</h4>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-secondary text-sm rounded-lg"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      <a
                        href={project.link}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm"
                        title="View live project"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                      <a
                        href={project.github}
                        className="flex items-center gap-2 px-4 py-2 border border-border hover:bg-accent rounded-lg transition-colors text-sm"
                        title="View source code"
                      >
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* All Projects Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group bg-background border border-border rounded-lg overflow-hidden hover:border-red-500/20 transition-all duration-300"
              >
                <div className="relative h-32 bg-gradient-to-br from-red-500/10 to-black/10 flex items-center justify-center">
                  <Smartphone className="h-8 w-8 text-red-500/60" />
                </div>
                <div className="p-4">
                  <h4 className="font-bold mb-2">{project.title}</h4>
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-secondary text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.link}
                      className="flex-1 text-center py-2 bg-red-500 hover:bg-red-600 text-white rounded text-sm transition-colors"
                      title="View project"
                    >
                      View
                    </a>
                    <a
                      href={project.github}
                      className="p-2 border border-border hover:bg-accent rounded transition-colors"
                      title="View code"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
