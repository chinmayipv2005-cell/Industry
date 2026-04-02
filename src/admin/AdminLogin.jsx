 import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "admin@gmail.com",
    password: "1234"
  });

  const handleLogin = async (e) => {
    e.preventDefault(); // ✅ prevent reload

    console.log(form);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        form
      );

      // ✅ store token
      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      // ✅ use navigate instead of window.location
      navigate("/admin");   // 🔥 go to admin dashboard
      
    } catch (err) {
      console.error(err);
      alert("Invalid credentials");
    }
  };

  return (
    <div>
      <h2>Admin Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={form.email}   // ✅ controlled input
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <br />

        <input
          type="password"
          placeholder="Password"
          value={form.password}   // ✅ controlled input
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}