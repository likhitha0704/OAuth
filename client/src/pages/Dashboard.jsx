import  { jwtDecode } from "jwt-decode";

function Dashboard() {
  const token = localStorage.getItem("token");
  const user = jwtDecode(token);

  if (user.role !== "admin") {
    return <h2>Access Denied</h2>;
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>
    </div>
  );
}

export default Dashboard;
