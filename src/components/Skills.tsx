"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Mobile Development",
    skills: [
      { name: "React Native", level: 90 },
      { name: "Flutter", level: 85 },
      { name: "iOS (Swift)", level: 80 },
      { name: "Android (Kotlin)", level: 82 },
    ]
  },
  {
    title: "Frontend Technologies",
    skills: [
      { name: "React.js", level: 88 },
      { name: "Next.js", level: 85 },
      { name: "TypeScript", level: 87 },
      { name: "JavaScript", level: 92 },
    ]
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Firebase", level: 85 },
      { name: "MongoDB", level: 78 },
      { name: "SQL", level: 75 },
    ]
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Figma", level: 83 },
      { name: "AWS", level: 72 },
      { name: "Agile/Scrum", level: 85 },
    ]
  }
];

const technologies = [
  "React Native", "Flutter", "Swift", "Kotlin", "React.js", "Next.js",
  "TypeScript", "JavaScript", "Node.js", "Firebase", "MongoDB", "Git",
  "AWS", "Figma", "Redux", "GraphQL", "REST API", "Jest"
];

export default function Skills() {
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

  const skillBarVariants = {
    hidden: { width: "0%" },
    visible: (level: number) => ({
      width: `${level}%`,
      transition: { duration: 1.5, ease: "easeOut" as const }
    })
  };

  return (
    <section id="skills" className="py-20">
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
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise and proficiency levels
            </p>
          </motion.div>

          {/* Skill Categories */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={itemVariants}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold mb-6">{category.title}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          variants={skillBarVariants}
                          custom={skill.level}
                          className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Technology Tags */}
          <motion.div variants={itemVariants} className="text-center">
            <h3 className="text-2xl font-bold mb-8">Technologies I Work With</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {technologies.map((tech, index) => (
                <motion.span
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 bg-secondary hover:bg-red-500/10 hover:text-red-500 rounded-lg text-sm font-medium transition-colors cursor-default border border-border hover:border-red-500/20"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
