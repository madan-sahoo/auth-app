import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4" style={{ width: "20rem" }}>
        <h1 className="text-center">Welcome</h1>
        <p className="text-center">Please choose an option</p>

        <div className="d-flex gap-2">
          <button
            className="btn btn-primary w-100"
            onClick={() => navigate("/register")}
          >
            Register
          </button>

          <button
            className="btn btn-secondary w-100"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}