import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";

const links = [
  ["Dashboard", "/admin"], ["Add Product", "/addproduct"],
  ["Products", "/listproduct"], ["Orders", "/ordermanagement"],
  ["Feedback", "/customerfeedback"], ["AI Analyst", "/ai-business"],
];
export default function Navbar() {
  const navigate = useNavigate();
  useLocation();
  const loggedIn = Boolean(localStorage.getItem("admin-token"));
  return <nav className="rb-admin-nav" aria-label="Administration">
    <div className="rb-nav-inner">
      <Link to="/" className="rb-brand">Rimberio <span className="rb-nav-tag">Studio</span></Link>
      <div className="rb-nav-actions">{loggedIn ? <button className="rb-button-secondary" onClick={() => { localStorage.removeItem("admin-token"); navigate("/login"); }}>Log out</button> : <Link to="/login" className="rb-button">Log in</Link>}</div>
    </div>
    <div className="rb-nav-links">{links.map(([label,path]) => <NavLink key={path} to={path} className={({isActive}) => isActive ? "rb-nav-link active" : "rb-nav-link"}>{label}</NavLink>)}</div>
  </nav>;
}
