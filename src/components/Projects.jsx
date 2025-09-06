import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
  FaMobile,
  FaServer,
} from "react-icons/fa";
import "./Projects.css";

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const projects = [
    {
      id: 1,
      title: "Django E-Commerce Platform",
      description:
        "A comprehensive e-commerce solution built with Django, featuring user authentication, product management, shopping cart, and payment integration.",
      image: "/api/placeholder/600/400",
      technologies: ["Django", "Python", "HTML", "CSS", "JavaScript", "SQLite"],
      category: "fullstack",
      github: "https://github.com/Sultanul2164/django-ecommerce-master",
      live: "https://github.com/Sultanul2164/django-ecommerce-master",
      featured: true,
    },
    {
      id: 2,
      title: "Django Restaurant Management",
      description:
        "A restaurant management system built with Django, featuring menu management, order tracking, and customer management capabilities.",
      image: "/api/placeholder/600/400",
      technologies: ["Django", "Python", "HTML", "CSS", "JavaScript"],
      category: "fullstack",
      github: "https://github.com/Sultanul2164/django_restaurant_project",
      live: "https://github.com/Sultanul2164/django_restaurant_project",
      featured: true,
    },
    {
      id: 3,
      title: "Real Estate Website",
      description:
        "A modern real estate website built with PHP, featuring property listings, search functionality, and responsive design.",
      image: "/api/placeholder/600/400",
      technologies: ["PHP", "HTML", "CSS", "JavaScript", "MySQL"],
      category: "fullstack",
      github: "https://github.com/Sultanul2164/Real-Estate-Website-main",
      live: "https://github.com/Sultanul2164/Real-Estate-Website-main",
      featured: false,
    },
    {
      id: 4,
      title: "E-Commerce Frontend",
      description:
        "A responsive e-commerce frontend built with modern CSS and JavaScript, featuring product showcases and interactive elements.",
      image: "/api/placeholder/600/400",
      technologies: ["HTML", "CSS", "SCSS", "JavaScript"],
      category: "frontend",
      github: "https://github.com/Sultanul2164/370-E-Commerce",
      live: "https://github.com/Sultanul2164/370-E-Commerce",
      featured: false,
    },
    {
      id: 5,
      title: "OOP Quiz Game",
      description:
        "An interactive quiz game built with Python using Object-Oriented Programming principles, featuring multiple choice questions and scoring system.",
      image: "/api/placeholder/600/400",
      technologies: ["Python", "OOP", "Tkinter", "JSON"],
      category: "backend",
      github: "https://github.com/Sultanul2164/OOP-project-Quiz-game",
      live: "https://github.com/Sultanul2164/OOP-project-Quiz-game",
      featured: true,
    },
    {
      id: 6,
      title: "Intern Project - HTML/CSS/JS",
      description:
        "A comprehensive web development project showcasing HTML, CSS, and JavaScript skills with modern responsive design and interactive features.",
      image: "/api/placeholder/600/400",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      category: "frontend",
      github: "https://github.com/Sultanul2164/intern-project-html-css-js",
      live: "https://github.com/Sultanul2164/intern-project-html-css-js",
      featured: false,
    },
  ];

  const categories = [
    { key: "all", label: "All Projects" },
    { key: "fullstack", label: "Full Stack" },
    { key: "frontend", label: "Frontend" },
    { key: "backend", label: "Backend" },
    { key: "mobile", label: "Mobile" },
  ];

  const filteredProjects = projects.filter(
    (project) => filter === "all" || project.category === filter
  );

  const getCategoryIcon = (category) => {
    switch (category) {
      case "frontend":
        return FaCode;
      case "backend":
        return FaServer;
      case "mobile":
        return FaMobile;
      default:
        return FaCode;
    }
  };

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.div
          className="projects-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="projects-header" variants={itemVariants}>
            <h2 className="section-title">
              My <span className="highlight">Projects</span>
            </h2>
            <p className="section-description">
              Here are some of my recent projects that showcase my skills and
              experience in web development.
            </p>
          </motion.div>

          <motion.div className="project-filters" variants={itemVariants}>
            {categories.map((category) => (
              <motion.button
                key={category.key}
                className={`filter-btn ${
                  filter === category.key ? "active" : ""
                }`}
                onClick={() => setFilter(category.key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  backgroundColor:
                    filter === category.key ? "#007bff" : "transparent",
                  color: filter === category.key ? "#fff" : "#333",
                }}
              >
                {category.label}
              </motion.button>
            ))}
          </motion.div>

          <motion.div className="projects-grid">
            <AnimatePresence mode="wait">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className={`project-card ${
                    project.featured ? "featured" : ""
                  }`}
                  variants={itemVariants}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{
                    y: -10,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                  }}
                  layout
                >
                  <div className="project-image">
                    <div className="project-placeholder">
                      <div className="placeholder-content">
                        <div className="placeholder-icon">
                          {React.createElement(
                            getCategoryIcon(project.category)
                          )}
                        </div>
                        <span>{project.title}</span>
                      </div>
                    </div>
                    <div className="project-overlay">
                      <div className="project-links">
                        <motion.a
                          href={project.github}
                          className="project-link"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaGithub />
                        </motion.a>
                        <motion.a
                          href={project.live}
                          className="project-link"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaExternalLinkAlt />
                        </motion.a>
                      </div>
                    </div>
                  </div>

                  <div className="project-content">
                    <div className="project-header">
                      <h3 className="project-title">{project.title}</h3>
                      {project.featured && (
                        <span className="featured-badge">Featured</span>
                      )}
                    </div>

                    <p className="project-description">{project.description}</p>

                    <div className="project-technologies">
                      {project.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          className="tech-tag"
                          whileHover={{ scale: 1.1 }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: techIndex * 0.1 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <motion.div
            className="projects-footer"
            variants={itemVariants}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <p className="more-projects">
              Want to see more projects? Check out my{" "}
              <a
                href="https://github.com/Sultanul2164"
                className="github-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub profile
              </a>{" "}
              for more repositories and contributions.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
