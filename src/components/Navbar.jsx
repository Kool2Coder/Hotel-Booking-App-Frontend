import { useState } from 'react';
import '../Style/NavigationBar.css'

function NavigationBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
    <div className="navbar-container">
      {/* Logo */}
      <div className="logo">HotelBooking</div>

      {/* Menu Icon for Mobile */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* Navbar Links */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><a href="/">Home</a></li>
        <li><a href="/hotel">Hotels</a></li>
        <li><a href="/about">About</a></li>
        <li className='noHoverEffect'><a href="/dashboard"><svg
  width="20"
  height="18"
  viewBox="0 0"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <circle cx="12" cy="8" r="4" stroke="yellow" stroke-width="2" />
  <path
    d="M4 20c0-4 4-6 8-6s8 2 8 6"
    stroke="yellow"
    stroke-width="2"
    stroke-linecap="round"
  />
</svg>
</a></li>
        <li><a href="/login" className="login-btn">Login</a></li>
      </ul>
    </div>
  </nav>

  );
}

export default NavigationBar;