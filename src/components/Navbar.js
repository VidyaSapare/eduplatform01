import { Link } from "react-router-dom";



export default function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="navbar-logo">
        EduPlatform
      </div>

      {/* Navigation Links */}
      <ul className="navbar-links">
      {/*  <li>
          <Link to="/" className="nav-link">Home</Link>
         
        </li>
        <li>
          <Link to="/enquiry" className="nav-link">Enquiry</Link>
        </li>*/}

        <li>
          <Link to="/" className="nav-link">Home</Link>
        </li>
        
        <li>
          <Link to="/enquiry" className="nav-link">Enquiry</Link>
        </li>
      </ul>

      {/* CTA Button */}
      <div>
      {/*  <Link to="/enquiry" className="cta-button">
          Get Started
        </Link>*/}
        <Link to="/enquiry" className="cta-button">Get Started</Link>
      </div>

    </nav>
  );
}