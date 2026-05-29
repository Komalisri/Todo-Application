import React from 'react'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="navbar-logo">📝</span>
          <h1 className="navbar-title">TodoMaster</h1>
        </div>
        <div className="navbar-menu">
          <a href="#home" className="navbar-link">Home</a>
          <a href="#tasks" className="navbar-link">Tasks</a>
          <a href="#about" className="navbar-link">About</a>
          <a href="#contact" className="navbar-link active">Contact</a>
        </div>
      </div>
    </nav>
  )
} 

export default Navbar
