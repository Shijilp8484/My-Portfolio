import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useInView, AnimatePresence } from 'framer-motion'
import './Projects.css'
import ourBrand from '../assets/our brand.png'
import stalinDas from '../assets/Stalin Das.png'
import soon from '../assets/soon.png'
import notImg from '../assets/not.png'

const projects = [
  {
    id: 1,
    title: 'chai',
    image: { webp: '/projects/chai.webp', jpg: '/projects/chai.jpg', width: 1200, height: 900 }
  },
  {
    id: 2,
    title: 'noodle',
    image: { webp: '/projects/finalfinalpng.webp', jpg: '/projects/finalfinalpng.jpg', width: 1200, height: 900 }
  },
  {
    id: 3,
    title: 'fine',
    image: { webp: '/projects/fine.webp', jpg: '/projects/fine.jpg', width: 1200, height: 900 }
  },
  {
    id: 4,
    title: 'spidey',
    image: { webp: '/projects/graded.webp', jpg: '/projects/graded.jpg', width: 1200, height: 900 }
  },
  {
    id: 5,
    title: 'onam',
    image: { webp: '/projects/onam1.webp', jpg: '/projects/onam1.jpg', width: 1200, height: 900 }
  },
  {
    id: 6,
    title: 'Nissan',
    image: { webp: '/projects/nissan.webp', jpg: '/projects/nissan.jpg', width: 1200, height: 900 }
  },
  {
    id: 7,
    title: 'film poster',
    image: { webp: '/projects/cracked.webp', jpg: '/projects/cracked.jpg', width: 1200, height: 900 }
  },
  {
    id: 8,
    title: 'Mammooka',
    image: { webp: '/projects/74.webp', jpg: '/projects/74.jpg', width: 1200, height: 900 }
  },
  {
    id: 9,
    title: 'FUN',
    image: { webp: '/projects/fun.webp', jpg: '/projects/fun.jpg', width: 1200, height: 900 }
  },
  {
    id: 10,
    title: 'nikee',
    image: { webp: '/projects/shooo2.webp', jpg: '/projects/shooo2.jpg', width: 1200, height: 900 }
  },
  {
    id: 11,
    title: 'polo',
    image: { webp: '/projects/4058.webp', jpg: '/projects/4058.jpg', width: 1200, height: 900 }
  },
  {
    id: 12,
    title: 'jota ',
    image: { webp: '/projects/jota-2.webp', jpg: '/projects/jota-2.jpg', width: 1200, height: 900 }
  },
  {
    id: 13,
    title: '.. ',
    image: { webp: '/projects/instegram.webp', jpg: '/projects/instegram.jpg', width: 1200, height: 900 }
  },
  {
    id: 14,
    title: 'Our Brand',
    image: { webp: ourBrand, jpg: ourBrand, width: 1200, height: 900 }
  },
  {
    id: 15,
    title: 'Stalin Das',
    image: { webp: stalinDas, jpg: stalinDas, width: 1200, height: 900 }
  },
  {
    id: 16,
    title: 'Coming Soon',
    image: { webp: soon, jpg: soon, width: 1200, height: 900 }
  },
  
]

const ProjectCard = ({ project, index, onClick }) => {
  const ref = useRef(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="project-card"
    >
      <div className="project-card-inner" style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}>
        <div className="project-image-wrapper">
          <picture>
            <source srcSet={project.image.webp} type="image/webp" />
            <img
              src={project.image.jpg}
              alt={project.title}
              loading="lazy"
              decoding="async"
              width={project.image.width}
              height={project.image.height}
              className="project-image"
            />
          </picture>
          <div className="project-overlay" style={{ transform: "translateZ(30px)" }}>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <div className="project-details">
                <span className="view-project-btn">Full View →</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Work
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={(proj) => setSelectedProject(proj)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedProject.image.jpg} alt={selectedProject.title} className="lightbox-image" />
              <button className="lightbox-close" onClick={() => setSelectedProject(null)}>
                <span>&times;</span>
              </button>
              <div className="lightbox-info">
                {/* <h3 className="lightbox-title">{selectedProject.title}</h3> */}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
