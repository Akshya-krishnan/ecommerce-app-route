"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const cartItems = useSelector((state: any) => state.cart?.items || []);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <nav className="navbar-custom">
      
      <Link href="/" className="navbar-brand">
        Shopora
      </Link>

      
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </div>

      
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}

        
        <Link
          href="/cart"
          className="nav-link cart-link"
          onClick={() => setMenuOpen(false)}
        >
          <FiShoppingCart size={20} />
          <span className="cart-count">({cartItems.length})</span>
        </Link>
      </div>
    </nav>
  );
}
