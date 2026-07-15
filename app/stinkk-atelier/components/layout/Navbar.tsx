import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const Navbar = () => {
  const router = useRouter();

  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">
          <Link href="/">STINKK ATELIER</Link>
        </div>
        <ul className="nav-links">
          <li>
            <Link href="/">HOME</Link>
          </li>
          <li>
            <Link href="/projects">PROJECTS</Link>
          </li>
          <li>
            <Link href="/shop">SHOP</Link>
          </li>
          <li>
            <Link href="/atelier">ATELIER</Link>
          </li>
          <li>
            <Link href="/journal">JOURNAL</Link>
          </li>
          <li>
            <Link href="/contact">CONTACT</Link>
          </li>
        </ul>
        <div className="shopping-bag">
          <Link href="/cart">
            <span className="icon">🛒</span>
          </Link>
        </div>
      </div>
      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          background: transparent;
          transition: background 0.3s ease;
          z-index: 1000;
        }
        .navbar.scrolled {
          background: #090909;
        }
        .container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
        }
        .nav-links {
          display: flex;
          list-style: none;
        }
        .nav-links li {
          margin: 0 15px;
        }
        .nav-links a {
          color: #f5f5f3;
          text-decoration: none;
          font-weight: bold;
        }
        .shopping-bag .icon {
          font-size: 24px;
          color: #f5f5f3;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;