import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Responsive Portfolio Website',
      description: 'A fully responsive personal portfolio built with HTML, CSS, and JavaScript. Features smooth animations and mobile-first design.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      image: 'https://picsum.photos/seed/portfolio/400/300',
      link: 'https://github.com/parvejg',
      demo: ''
    },
    {
      title: 'React E-Commerce App',
      description: 'A dynamic e-commerce application using ReactJS, with state management and API integration.',
      tech: ['ReactJS', 'CSS', 'ASP.NET Web API'],
      image: 'https://picsum.photos/seed/ecommerce/400/300',
      link: 'https://github.com/parvejg',
      demo: ''
    },
    {
      title: 'Angular Task Manager',
      description: 'A task management app built with Angular.JS, featuring CRUD operations and user authentication.',
      tech: ['Angular.JS', 'CSS', 'GitHub'],
      image: 'https://picsum.photos/seed/angular/400/300',
      link: 'https://github.com/parvejg',
      demo: ''
    },
    {
      title: 'API Backend Service',
      description: 'A RESTful API developed with ASP.NET Web API, deployed on Linux server for data management.',
      tech: ['ASP.NET Web API', 'Linux', 'GitHub'],
      image: 'https://picsum.photos/seed/api/400/300',
      link: 'https://github.com/parvejg',
      demo: ''
    }
  ];

  return (
    <motion.section
      className="projects"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="container">
        <h2>My Projects</h2>
        <p>Here are some of the projects I've worked on, showcasing my skills in frontend and backend development.</p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              {/* Image Section */}
              <div className="card-image">
                <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
              </div>

              {/* Content Section */}
              <div className="card-content">
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.description}</p>

                {/* Tech Stack */}
                <div className="card-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>

                {/* Links */}
                <div className="card-links">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn github-btn">
                    GitHub
                  </a>
                  <a
                    href={project.demo || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn demo-btn ${!project.demo ? 'disabled' : ''}`}
                    aria-disabled={!project.demo}
                  >
                    {!project.demo ? 'Coming Soon' : 'Live Demo'}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;