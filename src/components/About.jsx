import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './About.css'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const skills = [
    { name: 'Web Development', level: 95 },
    { name: 'Graphic Design', level: 90 },
    { name: 'UI/UX Design', level: 85 },
    { name: 'Motion Graphics', level: 80 }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section id="about" className="about" ref={ref}>
      <div className="about-bg-text">ABOUT</div>
      <div className="container">
        <div className="about-grid">
          <motion.div 
            className="about-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="visual-box">
              <span className="visual-letter">A</span>
              <div className="visual-accent"></div>
            </div>
          </motion.div>

          <motion.div 
            className="about-content"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h2 className="section-title" variants={itemVariants}>
              About Me
            </motion.h2>
            
            <motion.div className="about-text" variants={itemVariants}>
              <p className="lead">
                Graphic Designer & Visual Developer creating immersive digital experiences.
              </p>
              <p>
                Based in Calicut, I specialize in the architecture of clean digital experiences. My work bridges the gap between sophisticated brand systems and high-performance responsive web design.
              </p>
              <p>
                I believe that true design excellence lies in the balance of aesthetic beauty and functional logic. By distilling complex ideas into minimal, impactful interfaces, I help brands establish a professional and enduring digital presence.
              </p>
            </motion.div>

            <motion.div className="skills-container" variants={itemVariants}>
              <h3 className="skills-title">Core Expertise</h3>
              <div className="skills-grid">
                {skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    whileHover={{ x: 5 }}
                  >
                    <span className="skill-name">{skill.name}</span>
                    <div className="skill-bar-bg">
                      <motion.div 
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About

