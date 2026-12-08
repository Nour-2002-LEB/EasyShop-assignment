import {Link} from "react-router-dom";

const currentYear = new Date().getFullYear();

function Footer({text = "Shop Easy"}) {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <Link className="footer-brand" to="/">Shop Easy</Link>
          <p>Everyday shopping, made simple.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <div className="footer-socials">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.4c-.3-.1-1.5-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.8v2.5H7V13h3.2v9z"/>
              </svg>
            </a>
            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16 2h-3.5v13.8a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .9.1V9.5a6.3 6.3 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.6 1.5V6.6A4.6 4.6 0 0 1 16 2z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
          </div>
        </nav>
      </div>
      <p className="footer-copyright">
        &copy; {currentYear} {text}. All rights reserved. Built by Nour Taleb with React, Redux and Router.
      </p>
    </footer>
  )
}

export default Footer