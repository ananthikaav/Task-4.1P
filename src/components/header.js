import React from 'react';
import './Header.css';
export default function Header() {
  return (
    <header className="header">
      <div className="logo">DEV@Deakin</div>
      <input className="search-input" type="search" placeholder="search"/>
      <div className="buttons">
        <button className="button">Post</button>
        <button className="button">Login</button>
      </div>
    </header>
  );
}
