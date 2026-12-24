import { Link } from "react-router-dom";
import { NavA, LoginLink } from "./NavLinks";

export default function Header() {
  return (
    <header className="q-hd">
      <div className="w q-in">
        <Link to="/" className="q-logo">
          <i></i>Umang Care
        </Link>
        <nav>
          <NavA to="/">Home</NavA>
          <NavA to="/about">About Us</NavA>
          <NavA to="/campaigns">Campaigns</NavA>
          <NavA to="/gallery">Gallery</NavA>
          <NavA to="/documents">Documents</NavA>
          <NavA to="/contact">Contact</NavA>
        </nav>
        <LoginLink className="q-lg">Login</LoginLink>
        <Link to="/campaigns" className="q-btn s">
          Donate Now
        </Link>
      </div>
    </header>
  );
}
