import React from 'react';
import './MainLayout.css';

const MainLayout = () => {
  return (
    <main className="main-layout">
      <div className="welcome-section">
        <h2>Welcome to Game Master's Companion</h2>
        <p>Your ultimate toolkit for managing RPG sessions with customizable widgets, random content generation, and intelligent campaign tools.</p>
      </div>
      
      <div className="widget-grid-container">
        <div className="grid-header">
          <h3>Widget Dashboard</h3>
          <div className="grid-controls">
            <button className="control-button">Add Widget</button>
            <button className="control-button">Save Layout</button>
            <select className="layout-selector">
              <option value="2x2">2x2 Grid</option>
              <option value="2x3">2x3 Grid</option>
              <option value="2x4">2x4 Grid</option>
            </select>
          </div>
        </div>
        
        <div className="widget-grid" data-layout="2x3">
          {/* Placeholder widgets */}
          <div className="widget-placeholder" data-position="0,0">
            <div className="placeholder-content">
              <h4>Random List Engine</h4>
              <p>Generate NPCs, items, encounters, and more with advanced cross-referencing</p>
              <button className="add-widget-btn">+ Add Widget</button>
            </div>
          </div>
          
          <div className="widget-placeholder" data-position="1,0">
            <div className="placeholder-content">
              <h4>Dice Roller</h4>
              <p>Roll multiple dice types with presets and history</p>
              <button className="add-widget-btn">+ Add Widget</button>
            </div>
          </div>
          
          <div className="widget-placeholder" data-position="0,1">
            <div className="placeholder-content">
              <h4>Combat Tracker</h4>
              <p>Track HP, buffs, debuffs, and character status</p>
              <button className="add-widget-btn">+ Add Widget</button>
            </div>
          </div>
          
          <div className="widget-placeholder" data-position="1,1">
            <div className="placeholder-content">
              <h4>Session Journal</h4>
              <p>Quick notes with timestamps and export functionality</p>
              <button className="add-widget-btn">+ Add Widget</button>
            </div>
          </div>
          
          <div className="widget-placeholder" data-position="0,2">
            <div className="placeholder-content">
              <h4>Random Elements</h4>
              <p>Combine lists for quick inspiration and session prep</p>
              <button className="add-widget-btn">+ Add Widget</button>
            </div>
          </div>
          
          <div className="widget-placeholder" data-position="1,2">
            <div className="placeholder-content">
              <h4>Custom Widget</h4>
              <p>Create your own widget or import from community</p>
              <button className="add-widget-btn">+ Add Widget</button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="info-section">
        <div className="feature-cards">
          <div className="feature-card">
            <h4>🎲 Advanced Random Generation</h4>
            <p>Sophisticated cross-reference system with tags and genres for endless content variety</p>
          </div>
          
          <div className="feature-card">
            <h4>⚙️ Customizable Interface</h4>
            <p>Drag-and-drop widgets, custom themes, and personalized layouts saved to your account</p>
          </div>
          
          <div className="feature-card">
            <h4>🤖 AI Campaign Builder (Coming Soon)</h4>
            <p>Describe your campaign and get custom content lists tailored to your world</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainLayout;