import React from 'react';
import './Header.css'; // We’ll create this CSS next

const Header: React.FC = () => {
  return (
    <header className="header tie-dye-bg">
      <h1 className="dad-name">Happy 70th Birthday, Dad!</h1>
      <button className="dark-toggle">🌙 Dark Mode</button>
    </header>
  );
};

export default Header;
