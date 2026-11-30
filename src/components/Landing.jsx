
import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import TenorEmbed from './TenorEmbed'
import './Landing.css'

const Landing = () => {
  const btnRef = useRef(null)
  const containerRef = useRef(null)

  const moveButton = () => {
    const btn = btnRef.current
    const container = containerRef.current

    if (!btn || !container) return

    const maxX = container.clientWidth - btn.offsetWidth
    const maxY = container.clientHeight - btn.offsetHeight

    btn.style.position = 'absolute'
    btn.style.left = `${Math.random() * Math.max(0, maxX)}px`
    btn.style.top = `${Math.random() * Math.max(0, maxY)}px`
  }

  return (
    <div className="container" ref={containerRef}>

      <TenorEmbed postId="24509724" aspectRatio="1" />

      <h1>Do you still love me?</h1>

      <p>This is answerable by YES or NO!</p>

      <div className="btn">
        <Link to="/yes" className="yes-btn">
          Yes
        </Link>

        <button
          id="moveBtn"
          ref={btnRef}
          onMouseEnter={moveButton}
          onTouchStart={moveButton}
        >
          No
        </button>
      </div>
    </div>
  )
}

export default Landing
