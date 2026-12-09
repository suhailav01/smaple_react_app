
import React, { useState } from 'react'
import '../Nav/Nav.css'
import { Link, NavLink, useNavigate } from 'react-router-dom'

export default function Nav() {
  
  const [search, setSearch] = useState("")
  console.log(search);
  
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()

    navigate("/products", {
      state: { searchText: search }
    })
  }

  return (
    <nav className="navbar">

      <div className="logo">MyWebsite</div>

      <ul className="nav-links">
        <li><NavLink className="nav-link" to="/">Home</NavLink></li>
        <li><NavLink className="nav-link" to="/products">Products</NavLink></li>
        <li><NavLink className="nav-link" to="/about">About</NavLink></li>
        <li><NavLink className="nav-link" to="/contact">Contact Us</NavLink></li>
      </ul>

      {/* Search Input */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      <Link to="/login" className="login-btn">Login</Link>

    </nav>
  )
}
