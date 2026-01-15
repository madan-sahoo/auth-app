import { useState } from "react";
import { register } from "../api/AuthApi";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState(null);
  const [type, setType] = useState("success");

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

    try {
        const response = await register(form);
        if (response.status === 201) {
            showMessage("User registered successfully", "success");

            setTimeout(() => {
                navigate("/login");
            }, 2000);
        }
    } catch (err) {
        if (err.response?.data?.message) {
            showMessage(err.response.data.message, "danger");
        } else {
            showMessage("Registration failed", "danger");
        }
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4" style={{ width: "24rem" }}>
        <h3 className="text-center mb-3">Register</h3>

        {message && (
          <div className={`alert alert-${type} text-center`} role="alert">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input className="form-control" name="username" onChange={handleChange} placeholder="Enter username" required/>

          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input className="form-control" type="email" name="email" onChange={handleChange} placeholder="Enter email" required/>
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input className="form-control" type="password" name="password" onChange={handleChange} placeholder="Enter password" required/>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}