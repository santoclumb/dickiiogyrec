import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="logo">EduFlow</Link>
          <p>Учись. Развивайся. Достигай.</p>
        </div>
        <div className="footer-links">
          <Link to="/courses">Курсы</Link>
          <Link to="/blog">Блог</Link>
          <Link to="/register">Регистрация</Link>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} EduFlow</p>
      </div>
    </footer>
  );
}

export default Footer;
