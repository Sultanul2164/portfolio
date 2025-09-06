import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from "react-icons/fa";
import "./Hero.css";

const Hero = () => {
  const socialLinks = [
    { icon: FaGithub, href: "https://github.com", color: "#333" },
    { icon: FaLinkedin, href: "https://linkedin.com", color: "#0077b5" },
    { icon: FaTwitter, href: "https://twitter.com", color: "#1da1f2" },
  ];

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-shapes">
          <motion.div
            className="shape shape-1"
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.div
            className="shape shape-2"
            animate={{
              rotate: -360,
              scale: [1, 0.8, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.div
            className="shape shape-3"
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>

      <motion.div
        className="container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="hero-content">
          <motion.div
            className="hero-text"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Hi, I'm{" "}
              <span className="highlight">Mohammad Sultanul Arefin</span>
            </motion.h1>

            <motion.div
              className="hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <span className="typed-text">Full Stack Developer</span>
            </motion.div>

            <motion.p
              className="hero-description"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              I create amazing digital experiences through clean code and
              innovative design. Passionate about building scalable applications
              and solving complex problems. Based in Dhaka, Bangladesh.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <motion.a
                href="#projects"
                className="btn btn-primary"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(0,123,255,0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#projects")
                    .scrollIntoView({ behavior: "smooth" });
                }}
              >
                View My Work
              </motion.a>

              <motion.a
                href="#contact"
                className="btn btn-secondary"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(108,117,125,0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    .scrollIntoView({ behavior: "smooth" });
                }}
              >
                <FaDownload className="btn-icon" />
                Download CV
              </motion.a>
            </motion.div>

            <motion.div
              className="hero-social"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.4 }}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="social-link"
                  whileHover={{
                    scale: 1.2,
                    rotate: 5,
                    color: social.color,
                  }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5 + index * 0.1 }}
                >
                  <social.icon />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-image"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="image-container">
              <motion.div
                className="profile-image"
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(0,123,255,0.4)",
                    "0 0 0 20px rgba(0,123,255,0)",
                    "0 0 0 0 rgba(0,123,255,0)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
              >
                <div className="placeholder-avatar">
                  <span>MSA</span>
                </div>
              </motion.div>

              <motion.div
                className="floating-elements"
                animate={{
                  y: [-10, 10, -10],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="floating-element element-1">💻</div>
                <div className="floating-element element-2">⚡</div>
                <div className="floating-element element-3">🚀</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
