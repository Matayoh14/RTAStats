import { NavLink } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";
import "../style.css";

function Header() {
  const { user, isAdmin, logout } = useAuth();

  return (
    <nav>
      <NavLink className="tab" to="/">
        RTAStats
      </NavLink>
      <NavLink className="tab" to="/heroes">
        Heroes
      </NavLink>
      <NavLink className="tab" to="/form">
        Input
      </NavLink>
      {isAdmin && (
        <NavLink className="tab" to="/admin">
          Admin
        </NavLink>
      )}
      <div className="nav-account">
        {user ? (
          <>
            <span className="tab">{user.email}</span>
            <button type="button" className="tab" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink className="tab" to="/login">
              Log in
            </NavLink>
            <NavLink className="tab" to="/register">
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Header;
