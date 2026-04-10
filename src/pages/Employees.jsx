import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load employees ❌");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>👥 Employees List</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {employees.length === 0 ? (
          <p>No employees found</p>
        ) : (
          <table
            border="1"
            cellPadding="10"
            style={{ marginTop: "20px", width: "100%" }}
          >
            <thead style={{ background: "#333", color: "#fff" }}>
              <tr>
                <th>ID</th>
                <th>Employee ID</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Phone</th>
                <th>Address</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.employee_id}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default Employees;