"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Heart, ArrowUp } from "lucide-react";

const socialLinks = [
  {
    icon: Mail,
    href: "mailto:mohammed.alhayashi@email.com",
    label: "Email"
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/mohammed-saleh",
    label: "LinkedIn"
  },
  {
    icon: Github,
    href: "https://github.com/mohammed-saleh",
    label: "GitHub"
  },
  {
    icon: Phone,
    href: "tel:+15551234567",
    label: "Phone"
  }
];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" }
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="py-16"
        >
          <div className="grid lg:grid-cols-4 gap-8 mb-12">
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-2xl font-bold gradient-text mb-4">
                  Mohammed Saleh Alhayashi
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-md">
                  Passionate mobile developer creating innovative applications that make a difference. 
                  Always learning, always building, always improving.
                </p>
              </div>
              
              <div className="flex gap-4">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="w-10 h-10 bg-background border border-border rounded-lg flex items-center justify-center hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title={link.label}
                  >
                    <link.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-red-500 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <h4 className="font-bold mb-6">Get In Touch</h4>
              <div className="space-y-3 text-muted-foreground">
                <p>Ready to work together?</p>
                <div>
                  <a
                    href="mailto:mohammed.alhayashi@email.com"
                    className="hover:text-red-500 transition-colors"
                  >
                    mohammed.alhayashi@email.com
                  </a>
                </div>
                <div>
                  <a
                    href="tel:+15551234567"
                    className="hover:text-red-500 transition-colors"
                  >
                    +1 (555) 123-4567
                  </a>
                </div>
                <p className="text-sm">Available for remote work</p>
              </div>
            </motion.div>
          </div>

          {/* Bottom Section */}
          <motion.div
            variants={itemVariants}
            className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <span>© 2024 Mohammed Saleh Alhayashi. Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>and lots of coffee</span>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors group"
              title="Back to top"
            >
              <ArrowUp className="h-4 w-4 group-hover:-translate-y-1 transition-transform" />
              Back to Top
            </button>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
