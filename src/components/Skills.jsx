import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaJs,
  FaNodeJs,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaDatabase,
  FaPhp,
  FaCode,
  FaMobile,
} from "react-icons/fa";
import { SiDjango, SiMysql, SiSass } from "react-icons/si";
import "./Skills.css";

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", icon: FaHtml5, level: 95, color: "#E34F26" },
        { name: "CSS3", icon: FaCss3Alt, level: 90, color: "#1572B6" },
        { name: "JavaScript", icon: FaJs, level: 85, color: "#F7DF1E" },
        { name: "SCSS/Sass", icon: SiSass, level: 80, color: "#CF649A" },
        { name: "React", icon: FaReact, level: 75, color: "#61DAFB" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Python", icon: FaPython, level: 90, color: "#3776AB" },
        { name: "Django", icon: SiDjango, level: 85, color: "#092E20" },
        { name: "PHP", icon: FaPhp, level: 80, color: "#777BB4" },
        { name: "MySQL", icon: SiMysql, level: 85, color: "#4479A1" },
        { name: "Node.js", icon: FaNodeJs, level: 70, color: "#339933" },
      ],
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", icon: FaGitAlt, level: 90, color: "#F05032" },
        { name: "Database", icon: FaDatabase, level: 85, color: "#336791" },
        { name: "OOP", icon: FaCode, level: 88, color: "#007bff" },
        {
          name: "Responsive Design",
          icon: FaMobile,
          level: 90,
          color: "#28a745",
        },
      ],
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.div
          className="skills-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="skills-header" variants={itemVariants}>
            <h2 className="section-title">
              My <span className="highlight">Skills</span>
            </h2>
            <p className="section-description">
              Here are the technologies and tools I work with to bring ideas to
              life.
            </p>
          </motion.div>

          <div className="skills-categories">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                className="skill-category"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <h3 className="category-title">{category.title}</h3>
                <div className="skills-grid">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      className="skill-item"
                      whileHover={{
                        scale: 1.05,
                        boxShadow: `0 10px 30px ${skill.color}20`,
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5,
                        duration: 0.6,
                      }}
                    >
                      <div
                        className="skill-icon"
                        style={{ color: skill.color }}
                      >
                        <skill.icon />
                      </div>
                      <div className="skill-info">
                        <h4 className="skill-name">{skill.name}</h4>
                        <div className="skill-level">
                          <div className="skill-bar">
                            <motion.div
                              className="skill-progress"
                              style={{ backgroundColor: skill.color }}
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{
                                delay:
                                  categoryIndex * 0.2 + skillIndex * 0.1 + 0.8,
                                duration: 1.5,
                                ease: "easeOut",
                              }}
                            />
                          </div>
                          <span className="skill-percentage">
                            {skill.level}%
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="skills-footer"
            variants={itemVariants}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <div className="learning-section">
              <h4>Currently Learning</h4>
              <div className="learning-tags">
                <motion.span
                  className="learning-tag"
                  whileHover={{ scale: 1.1 }}
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(0,123,255,0.4)",
                      "0 0 0 10px rgba(0,123,255,0)",
                      "0 0 0 0 rgba(0,123,255,0)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                >
                  React
                </motion.span>
                <motion.span
                  className="learning-tag"
                  whileHover={{ scale: 1.1 }}
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(0,123,255,0.4)",
                      "0 0 0 10px rgba(0,123,255,0)",
                      "0 0 0 0 rgba(0,123,255,0)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 1.5,
                  }}
                >
                  Node.js
                </motion.span>
                <motion.span
                  className="learning-tag"
                  whileHover={{ scale: 1.1 }}
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(0,123,255,0.4)",
                      "0 0 0 10px rgba(0,123,255,0)",
                      "0 0 0 0 rgba(0,123,255,0)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                >
                  MongoDB
                </motion.span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
