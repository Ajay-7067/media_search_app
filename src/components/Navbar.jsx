


import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const { pathname } = useLocation()

  const linkStyle = (path) =>
    `relative px-4 py-2 rounded-lg font-medium transition-all duration-300
     ${
       pathname === path
         ? 'bg-(--c4) text-(--c1) shadow-md scale-105'
         : 'text-(--c4) hover:bg-(--c4)/20 hover:scale-105'
     }
     active:scale-95`

  return (
    <div className="flex justify-between items-center px-10 py-6 bg-(--c1) backdrop-blur-md shadow-lg sticky top-0 z-50">
      
    
      <h2 className="text-2xl font-semibold tracking-wide text-(--c4)">
        Media<span className="text-white">Search</span>
      </h2>

      
      <div className="flex gap-6 items-center">
        <Link to="/" className={linkStyle('/')}>
          Search
        </Link>

        <Link to="/collection" className={linkStyle('/collection')}>
          Collection
        </Link>
      </div>
    </div>
  )
}

export default Navbar
