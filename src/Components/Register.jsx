import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../Features/UserSlice";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const message = useSelector((state) => state.counter.message);
  const isError = useSelector((state) => state.counter.isError);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profileURL, setProfileURL] = useState("");

const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    dispatch(
        addUser({
            uname: name,
            email,
            password,
            pic: profileURL,
        })
    );

    setTimeout(() => {
        const state = store.getState();
        if (!state.counter.isError) {
            navigate("/login");
        }
    }, 300);
};

  return (
    <div className="d-flex vh-100">

      <div className="w-50">
        <img
          src="https://images.pexels.com/photos/7814780/pexels-photo-7814780.jpeg"
          className="img-fluid h-100"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="d-flex flex-column align-items-center justify-content-center text-center w-25">
        <h1 style={{ color: "#b56828", fontSize: "3rem", fontWeight: "bold" }}>
          Register Now!
        </h1>
        <p style={{ color: "#705531" }}>Feel Nature With BROCELLE</p>
      </div>

      <div className="w-50 d-flex align-items-center justify-content-center">
        <div
          className="card p-4"
          style={{
            width: "80%",
            borderRadius: "20px",
            backgroundColor: "#e4dace",
          }}
        >
          <h3 className="text-center mb-4">Sign Up</h3>

          {message && (
            <div className={isError ? "alert alert-danger" : "alert alert-success"}>
              {message}
            </div>
          )}

          <form onSubmit={handleRegister}>
            <input
              className="form-control mb-3"
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="form-control mb-3"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Confirm Password"
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <input
              className="form-control mb-3"
              placeholder="Profile URL"
              onChange={(e) => setProfileURL(e.target.value)}
            />

            <button
              className="btn w-100"
              style={{ backgroundColor: "#b56828", color: "white" }}
            >
              Sign Up
            </button>
            
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;

