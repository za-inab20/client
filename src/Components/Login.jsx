import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getUser } from "../Features/UserSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const message = useSelector(
    (state) => state.counter.message
  );

  const isError = useSelector(
    (state) => state.counter.isError
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // 👑 Admin Login Check
    if (
      email === "admin@gmail.com" &&
      password === "12345"
    ) {
      navigate("/admin");
      return;
    }

    // 👤 Normal User Login
    dispatch(getUser({ email, password }));

    setTimeout(() => {
      if (!isError) {
        navigate("/");
      }
    }, 300);
  };

  return (
    <div className="d-flex vh-100">

      {/* Image */}
      <div className="w-50">
        <img
          src="https://images.pexels.com/photos/7814780/pexels-photo-7814780.jpeg"
          className="img-fluid h-100"
          style={{ objectFit: "cover" }}
          alt="Login"
        />
      </div>

      {/* Center Text */}
      <div className="d-flex flex-column align-items-center justify-content-center text-center w-25">
        <h1
          style={{
            color: "#b56828",
            fontSize: "3rem",
            fontWeight: "bold",
          }}
        >
          Welcome Back!
        </h1>

        <p style={{ color: "#705531" }}>
          Feel Nature With BORCELLE
        </p>
      </div>

      {/* Form */}
      <div className="w-50 d-flex align-items-center justify-content-center">
        <div
          className="card p-4"
          style={{
            width: "80%",
            borderRadius: "20px",
            backgroundColor: "#e4dace",
          }}
        >
          <h3 className="text-center mb-4">
            Login
          </h3>

          {message && (
            <div
              className={
                isError
                  ? "alert alert-danger"
                  : "alert alert-success"
              }
            >
              {message}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <input
              className="form-control mb-3"
              placeholder="Email"
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button
              className="btn w-100 mb-2"
              style={{
                backgroundColor: "#b56828",
                color: "white",
              }}
            >
              Login
            </button>

            <button
              type="button"
              className="btn w-100"
              style={{
                backgroundColor: "#705531",
                color: "white",
              }}
              onClick={() =>
                navigate("/registration")
              }
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;