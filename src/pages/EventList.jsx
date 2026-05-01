"use client";

import { Link } from "react-router-dom";
import "../styles/events.css";

export const EventList = () => {
  return (
    <div className="events-container">
      <div className="events-header">
        <div className="header-content">
          <h1>Welcome!</h1>
          <p>You don't have any events yet.</p>
        </div>
        <Link to="/events/create" className="btn btn-primary">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginRight: "0.5rem" }}
          >
            <path
              d="M10 4V16M4 10H16"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Create Event
        </Link>
      </div>

      <div className="empty-state">
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ marginBottom: "1.5rem", opacity: "0.5" }}
        >
          <circle cx="40" cy="40" r="40" fill="url(#empty-gradient)" />
          <path
            d="M40 24C31.1634 24 24 31.1634 24 40C24 48.8366 31.1634 56 40 56C48.8366 56 56 48.8366 56 40C56 31.1634 48.8366 24 40 24ZM40 52C33.3726 52 28 46.6274 28 40C28 33.3726 33.3726 28 40 28C46.6274 28 52 33.3726 52 40C52 46.6274 46.6274 52 40 52Z"
            fill="white"
          />
          <path
            d="M40 34V40H44"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient
              id="empty-gradient"
              x1="0"
              y1="0"
              x2="80"
              y2="80"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#667eea" />
              <stop offset="1" stopColor="#764ba2" />
            </linearGradient>
          </defs>
        </svg>
        <p>No events yet. Create your first event!</p>
        <Link to="/events/create" className="btn btn-primary">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginRight: "0.5rem" }}
          >
            <path
              d="M10 4V16M4 10H16"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Create Event
        </Link>
      </div>
    </div>
  );
};
