"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase } from "lucide-react";

const experiences = [
  {
    id: 1,
    title: "Senior Mobile Developer",
    company: "TechCorp Solutions",
    location: "Remote",
    duration: "2023 - Present",
    type: "Full-time",
    description: [
      "Lead development of cross-platform mobile applications using React Native and Flutter",
      "Collaborate with UI/UX designers to implement pixel-perfect designs",
      "Mentor junior developers and conduct code reviews",
      "Implement CI/CD pipelines for automated testing and deployment"
    ],
    technologies: ["React Native", "Flutter", "TypeScript", "Firebase", "AWS"]
  },
  {
    id: 2,
    title: "Mobile Application Developer",
    company: "Digital Innovations Inc.",
    location: "New York, NY",
    duration: "2022 - 2023",
    type: "Full-time",
    description: [
      "Developed native iOS and Android applications for various clients",
      "Integrated third-party APIs and payment gateways",
      "Optimized app performance and implemented analytics",
      "Worked closely with product managers to define feature requirements"
    ],
    technologies: ["Swift", "Kotlin", "React Native", "Node.js", "MongoDB"]
  },
  {
    id: 3,
    title: "Junior Mobile Developer",
    company: "StartupX",
    location: "San Francisco, CA",
    duration: "2021 - 2022",
    type: "Full-time",
    description: [
      "Built mobile apps from scratch using modern frameworks",
      "Participated in agile development processes",
      "Contributed to app store optimization and user acquisition",
      "Learned and implemented best practices for mobile development"
    ],
    technologies: ["React Native", "JavaScript", "Firebase", "Redux"]
  },
  {
    id: 4,
    title: "Mobile Development Intern",
    company: "CodeCraft Academy",
    location: "Remote",
    duration: "2020 - 2021",
    type: "Internship",
    description: [
      "Completed intensive mobile development bootcamp",
      "Built several practice applications and portfolio projects",
      "Learned fundamentals of mobile app development",
      "Collaborated on team projects using version control"
    ],
    technologies: ["React Native", "JavaScript", "Git", "REST APIs"]
  }
];

export default function Experience() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              My professional journey and the experiences that shaped my career in mobile development
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:transform md:-translate-x-px"></div>

            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience.id}
                  variants={itemVariants}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-red-500 rounded-full border-4 border-background md:transform md:-translate-x-1/2 z-10"></div>

                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-background border border-border rounded-xl p-6 hover:border-red-500/20 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold mb-1">
                            {experience.title}
                          </h3>
                          <p className="text-red-500 font-medium mb-2">
                            {experience.company}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          experience.type === "Full-time" 
                            ? "bg-green-500/10 text-green-500"
                            : "bg-blue-500/10 text-blue-500"
                        }`}>
                          {experience.type}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {experience.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {experience.location}
                        </div>
                      </div>

                      <ul className="space-y-2 mb-6">
                        {experience.description.map((item, itemIndex) => (
                          <li key={itemIndex} className="text-muted-foreground text-sm flex items-start gap-2">
                            <span className="w-1 h-1 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-secondary text-xs rounded-lg"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-red-500/10 text-red-500 rounded-lg">
              <Briefcase className="h-5 w-5" />
              <span className="font-medium">Open to new opportunities</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
