"use client";

import { useState } from "react";

import { Link, useLocation } from "react-router-dom";
import "../styles/navigation.css";
import Logo from "./Logo";
import { Menu, X } from "lucide-react";
import { navLinks } from "../lib/nvalinks";

export const Navigation = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <span className="logo">
          <Logo />
          <Link to="/" className="navbar-brand">
            Event Planner
          </Link>
        </span>

        <button
          className="navbar-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>

        <div className={`navbar-menu ${isMenuOpen ? "navbar-menu-open" : ""}`}>
          {navLinks.map((nav) => {
            return (
              <Link
                key={nav.id}
                to={nav.path}
                className={`nav-link ${
                  location.pathname === nav.path ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                {nav.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
