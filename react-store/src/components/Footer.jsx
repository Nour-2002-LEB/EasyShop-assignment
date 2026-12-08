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
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">TikTok</a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
        </nav>
      </div>
      <p className="footer-copyright">
        &copy; {currentYear} {text}. All rights reserved. Built by Nour Taleb with React, Redux and Router.
      </p>
    </footer>
  )
}

export default Footer