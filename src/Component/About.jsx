import React from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css';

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
          <img src="/src/assets/parvej-picc.jpg" alt="Parvej" className="profile-pic" />
          <h2>About Me</h2>
          <p>
            Hi, I'm Parvej, a dedicated frontend developer with a passion for crafting intuitive and visually appealing web applications.
            With expertise in HTML, CSS, ReactJS, Angular.JS, and more, I thrive on turning ideas into seamless user experiences.
            I also have experience with backend integrations using ASP.NET Web API, version control on GitHub, and working in Linux environments.
          </p>
          <p>
            My journey in web development started with a curiosity for how websites work, and it has evolved into a career focused on innovation and problem-solving.
            I enjoy collaborating on projects, learning new technologies, and contributing to open-source communities.
          </p>
          <div className="about-details">
            <h3>Key Highlights</h3>
            <ul>
              <li>Proficient in modern frontend frameworks like React and Angular.</li>
              <li>Experienced in API development and integration with ASP.NET.</li>
              <li>Skilled in version control and collaborative development on GitHub.</li>
              <li>Comfortable working in Linux environments for efficient development.</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;