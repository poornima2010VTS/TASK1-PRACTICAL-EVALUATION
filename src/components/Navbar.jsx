import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={navbar}>

      <div style={tabs}>
        <NavLink to="/dashboard" style={getLinkStyle}>
          Dashboard
        </NavLink>

        <NavLink to="/employees" style={getLinkStyle}>
          Employees
        </NavLink>

        <NavLink to="/projects" style={getLinkStyle}>
          Projects
        </NavLink>

        <NavLink to="/attendance" style={getLinkStyle}>
          Attendance
        </NavLink>
      </div>

      <button style={logoutBtn} onClick={logout}>
        Logout
      </button>

    </div>
  );
}

export default Navbar;


/// 🎨 STYLES

const navbar = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 30px",

  // 🔥 MATCH DASHBOARD
  background: "linear-gradient(to right, #667eea, #764ba2)",

  color: "white",
  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
};

const tabs = {
  display: "flex",
  gap: "20px",
};

const getLinkStyle = ({ isActive }) => ({
  textDecoration: "none",
  padding: "8px 16px",
  borderRadius: "8px",
  fontWeight: "500",
  color: "white",

  background: isActive
    ? "rgba(255,255,255,0.2)"
    : "transparent",

  transition: "0.3s",
});

const logoutBtn = {
  padding: "8px 16px",
  border: "none",
  borderRadius: "8px",

  // 🔥 MATCH PROJECT CARD COLOR
  background: "linear-gradient(135deg, #ff9966, #ff5e62)",

  color: "white",
  cursor: "pointer",
};