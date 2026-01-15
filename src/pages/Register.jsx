import { useState } from "react";
import { register } from "../api/AuthApi";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await register(form);
        if (response.status === 201) {
            alert("User registered successfully.");
            navigate("/dashboard");
        }
    } catch (err) {
        if (err.response?.data?.message) {
            alert(err.response.data.message);
        } else {
            alert("Registration failed");
        }
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4" style={{ width: "24rem" }}>
        <h3 className="text-center mb-3">Register</h3>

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
