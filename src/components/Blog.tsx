"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "The Future of Mobile Development: Trends to Watch in 2024",
    excerpt: "Exploring the latest trends in mobile development including AI integration, cross-platform frameworks, and emerging technologies.",
    date: "2024-01-15",
    readTime: "5 min read",
    category: "Technology",
    slug: "#"
  },
  {
    id: 2,
    title: "Building Scalable React Native Applications",
    excerpt: "Best practices and architectural patterns for creating maintainable and scalable React Native applications.",
    date: "2024-01-10",
    readTime: "8 min read",
    category: "Development",
    slug: "#"
  },
  {
    id: 3,
    title: "My Journey from Beginner to Mobile Developer",
    excerpt: "A personal story about learning mobile development, challenges faced, and lessons learned along the way.",
    date: "2024-01-05",
    readTime: "6 min read",
    category: "Career",
    slug: "#"
  }
];

export default function Blog() {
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section id="blog" className="py-20">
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
              Latest <span className="gradient-text">Blog</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Sharing insights, tutorials, and thoughts about mobile development and technology
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {blogPosts.map((post) => (
              <motion.article
                key={post.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-background border border-border rounded-xl overflow-hidden hover:border-red-500/20 transition-all duration-300 group"
              >
                <div className="h-48 bg-gradient-to-br from-red-500/20 to-black/20 flex items-center justify-center">
                  <div className="text-4xl gradient-text font-bold">
                    {post.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatDate(post.date)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-red-500 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <a
                    href={post.slug}
                    className="inline-flex items-center gap-2 text-red-500 hover:text-red-600 font-medium transition-colors"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div variants={itemVariants} className="text-center">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
            >
              View All Posts
              <ArrowRight className="h-5 w-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
