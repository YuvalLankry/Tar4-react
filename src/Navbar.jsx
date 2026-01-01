import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? "red" : "black",
    marginRight: "12px",
  });

  return (
    <nav>
      <NavLink to="/" style={linkStyle}>בית</NavLink>
      <NavLink to="/about" style={linkStyle}>אודות</NavLink>
      <NavLink to="/characters" style={linkStyle}>דמויות</NavLink>
    </nav>
  );
}

export default Navbar;
