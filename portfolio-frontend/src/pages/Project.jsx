import React from 'react';
import './Project.css';

const Project = () => {
  const projects = [
    {
      id: 1,
      title: "Skill Swap Platform",
      description: "Users trade skills (e.g., teach guitar for HTML help).",
      stack: "MERN or PHP + React",
      features: "Auth, CRUD, user profiles, search/filter",
      difficulty: "Intermediate"
    },
    {
      id: 2,
      title: "Collaborative Bucket List App",
      description: "Shared bucket lists with friends, real-time updates.",
      stack: "MERN + Socket.io",
      features: "Media uploads, shared access",
      difficulty: "Intermediate"
    },
    {
      id: 3,
      title: "Local Event/Workshop Finder",
      description: "Discover & post community events.",
      stack: "PHP + MongoDB + JS or React",
      features: "Google Maps for location-based search",
      difficulty: "Beginner"
    },
    {
      id: 4,
      title: "Personal Finance Tracker",
      description: "Manage income, expenses, and budgets.",
      stack: "MERN or PHP + JS",
      features: "Visual analytics using charts",
      difficulty: "Beginner"
    },
    {
      id: 5,
      title: "Quote Battle",
      description: "Users vote between quotes; rankings adjust.",
      stack: "MERN or PHP + MySQL",
      features: "Voting logic, dynamic ranking",
      difficulty: "Beginner"
    },
    {
      id: 6,
      title: "Recipe to Shopping List Converter",
      description: "Generate shopping list from recipes.",
      stack: "JS + PHP or MERN",
      features: "Weekly plans, item categorization",
      difficulty: "Beginner"
    },
    {
      id: 7,
      title: "Minimal Portfolio CMS",
      description: "User-editable portfolio via dashboard.",
      stack: "PHP + MySQL or Node + React",
      features: "Authenticated admin panel",
      difficulty: "Intermediate"
    },
    {
      id: 8,
      title: "Code Snippet Manager",
      description: "Save & search code snippets with tags.",
      stack: "MERN",
      features: "Prism.js for highlighting",
      difficulty: "Intermediate"
    },
    {
      id: 9,
      title: "Daily Journal + Mood Tracker",
      description: "Log moods and journal entries.",
      stack: "PHP or Node + React",
      features: "Mood-based suggestions, charts",
      difficulty: "Beginner"
    },
    {
      id: 10,
      title: "Feedback Collector Widget",
      description: "Embed widget to collect website feedback.",
      stack: "JS widget + Node or PHP backend",
      features: "Build a feedback dashboard",
      difficulty: "Intermediate"
    }
  ];

  return (
    <div className="project-page">
      <header className="header">
        <h1>Beginner Project Ideas</h1>
        <p className="subtitle">Hand-picked project ideas to boost your development skills</p>
      </header>
      
      <div className="filter-bar">
        <div className="filter-option">
          <label htmlFor="difficulty-filter">Filter by Difficulty:</label>
          <select id="difficulty-filter">
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
          </select>
        </div>
        <div className="filter-option">
          <label htmlFor="stack-filter">Filter by Stack:</label>
          <select id="stack-filter">
            <option value="all">All Stacks</option>
            <option value="mern">MERN</option>
            <option value="php">PHP</option>
            <option value="node">Node</option>
          </select>
        </div>
      </div>
      
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <h2>{project.title}</h2>
              <span className={`difficulty-badge ${project.difficulty.toLowerCase()}`}>
                {project.difficulty}
              </span>
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-details">
              <div className="detail">
                <span className="detail-label">Tech Stack:</span>
                <span className="detail-value">{project.stack}</span>
              </div>
              <div className="detail">
                <span className="detail-label">Key Features:</span>
                <span className="detail-value">{project.features}</span>
              </div>
            </div>
            <button className="view-project-btn">View Details</button>
          </div>
        ))}
      </div>
      
    
    </div>
  );
};

export default Project;