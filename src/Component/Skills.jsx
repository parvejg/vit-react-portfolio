import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '../styles/Skills.css';

import { 
  faHtml5, 
  faCss3, 
  faReact, 
  faAngular, 
  faGithub, 
  faLinux 
} from '@fortawesome/free-brands-svg-icons';
import { faPalette, faServer } from '@fortawesome/free-solid-svg-icons';

const Skills = () => {
  const skills = [
    { name: 'HTML', level: 95, icon: faHtml5 },
    { name: 'CSS', level: 90, icon: faCss3 },
    { name: 'ReactJS', level: 85, icon: faReact },
    { name: 'Angular.JS', level: 80, icon: faAngular },
    { name: 'GitHub', level: 88, icon: faGithub },
    { name: 'Linux', level: 75, icon: faLinux },
    { name: 'ASP.NET Web API', level: 78, icon: faServer },
    { name: 'UI/UX Design', level: 70, icon: faPalette },
  ];

  return (
    <motion.section
      className="skills"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="container">
        <h2>My Skills</h2>
        <p>Here are the technologies and tools I excel in, with my proficiency levels.</p>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-item"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="skill-header">
                <FontAwesomeIcon icon={skill.icon} className="skill-icon" />
                <h3>{skill.name}</h3>
              </div>
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, delay: 0.5 + index * 0.1 }}
                ></motion.div>
              </div>
              <span className="skill-level">{skill.level}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Skills;
