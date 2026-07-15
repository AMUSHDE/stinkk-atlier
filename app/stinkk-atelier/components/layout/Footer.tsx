import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <h2 className="footer-logo">STINKK ATELIER</h2>
          <p className="footer-quote">NOT MADE TO FIT IN.</p>
          <div className="footer-links">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">TikTok</a>
            <a href="/contact">Contact</a>
            <a href="/newsletter">Newsletter</a>
          </div>
        </div>
        <div className="footer-copyright">© STINKK ATELIER — All rights reserved</div>
      </div>
    </footer>
  );
};

export default Footer;