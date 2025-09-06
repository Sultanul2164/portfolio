import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaRocket, FaLightbulb, FaHeart } from "react-icons/fa";
import "./About.css";

const About = () => {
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

  const stats = [
    { number: "15+", label: "Projects Completed" },
    { number: "2+", label: "Years Experience" },
    { number: "100%", label: "Client Satisfaction" },
    { number: "24/7", label: "Available" },
  ];

  const values = [
    {
      icon: FaCode,
      title: "Clean Code",
      description:
        "I write maintainable, scalable, and efficient code that follows best practices and industry standards.",
    },
    {
      icon: FaRocket,
      title: "Performance",
      description:
        "Optimizing applications for speed and efficiency is always a priority in my development process.",
    },
    {
      icon: FaLightbulb,
      title: "Innovation",
      description:
        "Always exploring new technologies and creative solutions to solve complex problems.",
    },
    {
      icon: FaHeart,
      title: "Passion",
      description:
        "I love what I do and bring enthusiasm to every project I work on, especially in web development.",
    },
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="about-text" variants={itemVariants}>
            <h2 className="section-title">
              About <span className="highlight">Me</span>
            </h2>
            <p className="about-description">
              I'm Mohammad Sultanul Arefin, a passionate full-stack developer
              from Dhaka, Bangladesh. Born on March 20, 2002, I've been
              developing my skills in web development and creating digital
              solutions that make a difference in people's lives.
            </p>
            <p className="about-description">
              Currently based in Dhaka, I specialize in modern web technologies
              and enjoy building applications that are both functional and
              beautiful. When I'm not coding, you can find me exploring new
              technologies, contributing to open-source projects, or learning
              about the latest trends in web development.
            </p>
          </motion.div>

          <motion.div className="about-stats" variants={itemVariants}>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="stat-item"
                  whileHover={{ scale: 1.05, y: -5 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="about-values" variants={itemVariants}>
            <h3 className="values-title">What I Value</h3>
            <div className="values-grid">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  className="value-item"
                  whileHover={{
                    scale: 1.05,
                    y: -10,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.8 }}
                >
                  <div className="value-icon">
                    <value.icon />
                  </div>
                  <h4 className="value-title">{value.title}</h4>
                  <p className="value-description">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
