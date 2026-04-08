import React from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

const Hero = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* <span className="title-line">Creative</span> */}
          <p style={{ fontSize: '1rem', marginRight: '350px', color: 'green' }}>
            Hi I'm Shijil
          </p>
          <span style={{ fontSize: '4rem' }} className="title-line">
            Building digital<br />
            products, brands, and experiences.
          </span>
            

        </motion.h1>
        <motion.button
          className="cta-button"
          onClick={scrollToProjects}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View My Work
        </motion.button>
      </div>
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <div className="mouse"></div>
      </motion.div>
    </section>
  )
}

export default Hero


