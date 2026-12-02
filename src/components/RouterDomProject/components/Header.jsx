import React from 'react'
import { Link, NavLink } from "react-router";
import '../../../css/header.css'

function Header() {
    return (
        <header className="header">
            <Link to="/" className="header-logo">MyApp</Link>
            <nav className="header-menu">
                <NavLink to="/" end className="header-link">Home</NavLink>
                <NavLink to="/about" className="header-link">About</NavLink>
                <NavLink to="/products" className="header-link">Products</NavLink>
                <NavLink to="/contact" className="header-link">Contact</NavLink>
            </nav>
        </header>
    )
}

export default Header
