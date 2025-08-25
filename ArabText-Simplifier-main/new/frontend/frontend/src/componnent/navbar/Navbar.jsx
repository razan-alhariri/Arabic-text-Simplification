import React from 'react';
import './Navbar.css'; 
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
    <nav className="navbar">
    <div className="navbar-logo">
      <Link to="/">المبسط الذكي</Link>
    </div>
    <ul className="navbar-links">
      <li>
      <Link to="/contact">اتصل بنا</Link>
        
      </li>
      <li>
        <Link to="/about">حول</Link>
      </li>
      <li>
        <Link to="/Services">خدمات</Link>
      </li>
      <Link to="/">الرئيسية</Link>
      <li>
        
      </li>
    </ul>
  </nav>
  );
};

export default Navbar;
