"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginScreen() {
  const router = useRouter();
  const [show, setShow] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    window.sessionStorage.setItem("cantt-admin", "1");
    router.replace("/admin/enquiries");
  }

  return (
    <div className="admin-login">
      <section className="admin-login-visual">
        <img src="/assets/admin-login.jpg" alt="" />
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
          <input id="adminEmail" type="email" required placeholder="Enter Email" />
          <label htmlFor="adminPassword">Password</label>
          <div className="admin-password">
            <input id="adminPassword" type={show ? "text" : "password"} required placeholder="Enter password" />
            <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow((value) => !value)}>
              <img src="/assets/admin-eye.svg" alt="" width="24" height="24" />
            </button>
          </div>
          <a href="/admin/login">Forgot Password?</a>
          <button className="admin-submit" type="submit">Login</button>
        </form>
      </section>
    </div>
  );
}
