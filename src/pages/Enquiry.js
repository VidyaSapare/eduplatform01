import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import Navbar from "../components/Navbar";

export default function Enquiry() {
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    country: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!form.name || !form.email || !form.country) {
      setError("Please fill all fields");
      return;
    }

    setUser(form);
    navigate("/dashboard");
  };

  return (
    <>
      <Navbar />

      <div className="enquiry-container">
        <div className="enquiry-card">
          <h2>Enquiry Form</h2>

          {error && <p className="error">{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
            />

            <input
              type="text"
              name="country"
              placeholder="Preferred Country"
              onChange={handleChange}
            />

            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </>
  );
}