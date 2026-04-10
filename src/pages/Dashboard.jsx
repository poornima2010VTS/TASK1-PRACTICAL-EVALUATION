import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div style={container}>
        <h1 style={title}>🏢 IT Company Portal</h1>
        <p style={subtitle}>Welcome to Dashboard</p>

        <div style={cardContainer}>

          {/* 👥 Employees */}
          <div
            style={{ ...card, ...employeeCard }}
            onClick={() => navigate("/employees")}
            onMouseEnter={(e) => hover(e)}
            onMouseLeave={(e) => leave(e)}
          >
            <h2>👥</h2>
            <p>Employees</p>
          </div>

          {/* 📁 Projects */}
          <div
            style={{ ...card, ...projectCard }}
            onClick={() => navigate("/projects")}
            onMouseEnter={(e) => hover(e)}
            onMouseLeave={(e) => leave(e)}
          >
            <h2>📁</h2>
            <p>Projects</p>
          </div>

          {/* 🕒 Attendance */}
          <div
            style={{ ...card, ...attendanceCard }}
            onClick={() => navigate("/attendance")}
            onMouseEnter={(e) => hover(e)}
            onMouseLeave={(e) => leave(e)}
          >
            <h2>🕒</h2>
            <p>Attendance</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;


// 🎨 BASE STYLES
const container = {
  padding: "40px",
  textAlign: "center",
  background: "linear-gradient(to right, #667eea, #764ba2)",
  minHeight: "100vh",
  color: "white",
};

const title = {
  fontSize: "34px",
  fontWeight: "bold",
};

const subtitle = {
  marginBottom: "30px",
};

const cardContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "30px",
  flexWrap: "wrap",
};

const card = {
  padding: "35px",
  borderRadius: "16px",
  width: "200px",
  cursor: "pointer",
  textAlign: "center",
  fontSize: "18px",
  fontWeight: "bold",
  color: "white",
  transition: "all 0.3s ease",
  boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
};


// 🎨 UNIQUE COLORS (PROFESSIONAL)

const employeeCard = {
  background: "linear-gradient(135deg, #36d1dc, #5b86e5)", // blue
};

const projectCard = {
  background: "linear-gradient(135deg, #ff9966, #ff5e62)", // orange-red
};

const attendanceCard = {
  background: "linear-gradient(135deg, #00c9a7, #92fe9d)", // green
};


// ✨ HOVER EFFECT
const hover = (e) => {
  e.currentTarget.style.transform = "scale(1.08)";
  e.currentTarget.style.boxShadow = "0 12px 35px rgba(0,0,0,0.5)";
};

const leave = (e) => {
  e.currentTarget.style.transform = "scale(1)";
  e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
};