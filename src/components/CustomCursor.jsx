import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './CustomCursor.css'

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isLinkHovering, setIsLinkHovering] = useState(false)

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', updateMousePosition)

    // Check for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .filter-btn, .contact-link, .skill-tag, .nav-link')
    
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        setIsHovering(true)
        if (element.tagName === 'A' || element.classList.contains('nav-link') || element.classList.contains('contact-link')) {
          setIsLinkHovering(true)
        }
      })
      
      element.addEventListener('mouseleave', () => {
        setIsHovering(false)
        setIsLinkHovering(false)
      })
    })

    return () => {
      window.removeEventListener('mousemove', updateMousePosition)
    }
  }, [])

  // Hide cursor on touch devices
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0

  if (isTouchDevice) {
    return null
  }

  return (
    <>
      <motion.div
        className={`cursor ${isHovering ? 'hover' : ''} ${isLinkHovering ? 'link-hover' : ''}`}
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
        }}
      />
    </>
  )
}

export default CustomCursor


