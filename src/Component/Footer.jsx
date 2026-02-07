import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faInstagram } from '@fortawesome/free-brands-svg-icons';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Animation variants
  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const iconVariants = {
    hover: { scale: 1.3, color: '#ff4d5a', transition: { duration: 0.3 } }
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* About Section */}
        <motion.div
          className="footer-section"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3>About Me</h3>
          <p>
            I'm Parvej, a full-stack developer passionate about building responsive and modern web applications.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          className="footer-section"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3>Quick Links</h3>
          <ul>
            <Link to="/about"><li>About</li></Link>
            <Link to="/skills"><li>Skills</li></Link>
            <Link to="/projects"><li>Projects</li></Link>
            <Link to="/contact"><li>Contact</li></Link>
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          className="footer-section"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h3>Contact</h3>
          <p>Email: parvezpg321@gmail.com</p>
          <p>Phone: +91 6398823209</p>
          <div className="footer-social">
            <motion.a
              href="https://github.com/parvejg/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover="hover"
              variants={iconVariants}
            >
              <FontAwesomeIcon icon={faGithub} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/md-parvej-6b6a5a259/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover="hover"
              variants={iconVariants}
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </motion.a>
            <motion.a
              href="https://www.instagram.com/parvez321pg?igsh=c3JncjhtamZpa3hh"
              target="_blank"
              rel="noopener noreferrer"
              whileHover="hover"
              variants={iconVariants}
            >
              <FontAwesomeIcon icon={faInstagram} />
            </motion.a>
          </div>
        </motion.div>

      </div>

      {/* Footer Bottom */}
      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p>&copy; {currentYear} Parvej. All rights reserved.</p>
      </motion.div>
    </footer>
  );
};

export default Footer;
