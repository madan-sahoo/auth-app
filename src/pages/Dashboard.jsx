import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const username = "User";

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      <h1>Welcome back! 🎉</h1>

      <p>
        Hello <strong>{username}</strong>.
      </p>

      <p>Need to protected.</p>

      {/* <p>This is a protected page.</p>
      <p>Only authenticated users can access this dashboard.</p> */}

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}