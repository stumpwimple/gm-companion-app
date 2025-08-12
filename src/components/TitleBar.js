import React from 'react';
import './TitleBar.css';

const TitleBar = () => {
  return (
    <header className="title-bar">
      <div className="title-bar-content">
        <div className="title-section">
          <h1 className="app-title">Game Master's Companion</h1>
          <span className="app-subtitle">Your Ultimate RPG Session Tool</span>
        </div>
        
        <nav className="title-nav">
          <button className="nav-button">Dashboard</button>
          <button className="nav-button">Settings</button>
          <button className="nav-button">Help</button>
        </nav>
        
        <div className="user-section">
          <button className="user-button">Sign In</button>
        </div>
      </div>
    </header>
  );
};

export default TitleBar;