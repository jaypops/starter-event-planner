"use client";

import { Link } from "react-router-dom";
import "../styles/home.css";

export const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>
          Plan Your Event With <span className="seprate">Ease</span>
        </h1>
        <p>
          Create, manage, and organize your events in one beautiful platform.
          From personal gatherings to professional conferences, EventPlanner has
          you covered.
        </p>

        <div className="home-links">
          <Link to="/login" className="btn btn-primary btn-large">
            Login
          </Link>
          <Link to="/register" className="btn btn-secondary btn-large">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};
