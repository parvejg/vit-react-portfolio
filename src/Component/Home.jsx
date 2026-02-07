import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/Home.css';

const Home = () => {
  return (
    <motion.section
      className="home"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="container">
        <motion.div
          className="hero"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1>Welcome to My Portfolio</h1>
          <h2>Hi, I'm Parvej</h2>
          <p>
            A passionate frontend developer specializing in creating dynamic, responsive web applications.
            Explore my skills, projects, and get in touch!
          </p>
          <div className="cta-buttons">
            <motion.button
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Link to="/projects">View My Work</Link>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Link to="/contact">Contact Me</Link>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Home;