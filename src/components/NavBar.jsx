import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function NavBar() {
  const { theme, toggleTheme, visits } = useApp();

  return (
    <nav className="nav">
      <div className="nav-inner container">
        <div className="brand">React SPA • Task 4</div>
        <div className="links">
          <NavLink to="/" end className={({isActive}) => `link ${isActive?'active':''}`}>Home</NavLink>
          <NavLink to="/about" className={({isActive}) => `link ${isActive?'active':''}`}>About</NavLink>
          <NavLink to="/contact" className={({isActive}) => `link ${isActive?'active':''}`}>Contact</NavLink>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:".6rem"}}>
          <span title="session visits" className="btn ghost">Visits: {visits}</span>
          <button className="btn" onClick={toggleTheme}>
            Toggle {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}
