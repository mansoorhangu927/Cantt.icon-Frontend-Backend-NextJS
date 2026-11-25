"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginScreen() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: data.get("email"), password: data.get("password") }),
    });
    if (!response.ok) {
      setError("Email or password is incorrect.");
      return;
    }
    router.replace("/admin/enquiries");
  }

  return (
    <div className="admin-login">
      <section className="admin-login-visual">
        <img src="/assets/admin-login.webp" alt="" />
        <div className="admin-login-card">
          <h1>Welcome to<br />Cantt Icon!</h1>
          <p>Your gateway to smarter business management</p>
        </div>
      </section>
      <section className="admin-login-panel">
        <a className="admin-login-logo" href="/" aria-label="Cantt Icon">
          <img src="/assets/logo.png" alt="Cantt Icon Corporate Square" />
        </a>
        <form onSubmit={onSubmit}>
          <h2>Login</h2>
          <p>Enter your Email and Password to sign in</p>
          <label htmlFor="adminEmail">Email Address</label>
          <input id="adminEmail" name="email" type="email" required placeholder="Enter Email" />
          <label htmlFor="adminPassword">Password</label>
          <div className="admin-password">
            <input id="adminPassword" name="password" type={show ? "text" : "password"} required placeholder="Enter password" />
            <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow((value) => !value)}>
              <img src="/assets/admin-eye.svg" alt="" width="24" height="24" />
            </button>
          </div>
          <a href="/admin/login">Forgot Password?</a>
          {error ? <p className="admin-error">{error}</p> : null}
          <button className="admin-submit" type="submit">Login</button>
        </form>
      </section>
    </div>
  );
}
