import React from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css';
import profilePic from '../assets/parvej-picc.jpg';

const About = () => {
  return (
    <motion.section
      className="about"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="container">
        <motion.div
          className="about-content"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Profile Image */}
          <motion.div
            className="profile-wrapper"
            whileHover={{ scale: 1.08, rotate: 1 }}
            transition={{ type: 'spring', stiffness: 180 }}
          >
            <div className="profile-ring">
              <img src={profilePic} alt="Parvej" className="profile-pic" />
            </div>
          </motion.div>

          <h2>About Me</h2>

          <p>
            Hi, I'm Parvej, a dedicated frontend developer with a passion for crafting intuitive and visually appealing web applications.
            With expertise in HTML, CSS, ReactJS, Angular.JS, and more, I thrive on turning ideas into seamless user experiences.
          </p>

          <p>
            My journey in web development started with a curiosity for how websites work, and it has evolved into a career focused on innovation and problem-solving.
            I enjoy collaborating on projects, learning new technologies, and contributing to open-source communities.
          </p>

          <div className="about-details">
            <h3>Key Highlights</h3>
            <ul>
              <li>Modern frontend frameworks: React & Angular</li>
              <li>Backend integration with ASP.NET Web API</li>
              <li>Version control & teamwork using GitHub</li>
              <li>Linux-based development environments</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
