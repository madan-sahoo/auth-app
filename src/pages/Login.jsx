import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/AuthApi";
import { saveToken } from "../utils/Auth";

export default function Login() {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState(null);
  const [type, setType] = useState("success");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();   

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const showMessage = (msg, msgType = "success") => {
    setMessage(msg);
    setType(msgType);

    setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await login(form);

      // 🔐 Save JWT using auth.js
      saveToken(response.data.accessToken);

      showMessage("Login successful", "success");

      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);

    } catch (err) {
      if (err.response?.data?.message) {
        showMessage(err.response.data.message, "danger");
      } else {
        showMessage("Login failed", "danger");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4" style={{ width: "24rem" }}>

        <h3 className="text-center mb-3">Login</h3>

        {message && (
          <div className={`alert alert-${type}`} role="alert">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              className="form-control"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              className="form-control"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>
      </div>
    </div>
  );
}