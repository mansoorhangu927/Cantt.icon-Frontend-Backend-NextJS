"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";

export default function ProfileScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("admin");
  const [profileMsg, setProfileMsg] = useState({ type: "", text: "" });
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState({ type: "", text: "" });
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    (async () => {
      const response = await fetch("/api/admin/profile");
      if (!response.ok) return;
      const data = await response.json();
      if (data.user) {
        setName(data.user.name || "");
        setEmail(data.user.email || "");
        setRole(data.user.role || "admin");
      }
    })();
  }, []);

  async function onProfileSubmit(event) {
    event.preventDefault();
    setProfileMsg({ type: "", text: "" });
    setSavingProfile(true);
    try {
      const response = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setProfileMsg({ type: "error", text: data.error || "Could not update profile." });
        return;
      }
      window.dispatchEvent(new CustomEvent("cantt-admin-profile", { detail: data.user }));
      setProfileMsg({ type: "ok", text: "Profile updated successfully." });
    } finally {
      setSavingProfile(false);
    }
  }

  async function onPasswordSubmit(event) {
    event.preventDefault();
    setPasswordMsg({ type: "", text: "" });
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: "error", text: "New passwords do not match." });
      return;
    }
    setSavingPassword(true);
    try {
      const response = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setPasswordMsg({ type: "error", text: data.error || "Could not change password." });
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordMsg({ type: "ok", text: "Password updated successfully." });
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <AdminShell
      title="Profile & Security"
      lede="Manage your administrator profile details and account password."
    >
      <div className="admin-profile-grid">
        <form className="admin-form" onSubmit={onProfileSubmit}>
          <h2 className="admin-card-title">Admin Profile</h2>
          <div className="admin-form-grid">
            <label className="span-2">
              Full Name
              <input
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter full name"
              />
            </label>
            <label className="span-2">
              Email Address
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter email address"
              />
            </label>
            <label className="span-2">
              Role
              <input type="text" value={role} disabled />
            </label>
          </div>
          {profileMsg.text ? (
            <p className={profileMsg.type === "error" ? "admin-error" : "admin-success"}>{profileMsg.text}</p>
          ) : null}
          <button className="admin-submit" type="submit" disabled={savingProfile}>
            {savingProfile ? "Saving..." : "Save Profile"}
          </button>
        </form>

        <form className="admin-form" onSubmit={onPasswordSubmit}>
          <h2 className="admin-card-title">Change Password</h2>
          <div className="admin-form-grid">
            <label className="span-2">
              Current Password
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                placeholder="Enter current password"
              />
            </label>
            <label className="span-2">
              New Password
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                placeholder="Minimum 6 characters"
              />
            </label>
            <label className="span-2">
              Confirm New Password
              <input
                type="password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Re-enter new password"
              />
            </label>
          </div>
          {passwordMsg.text ? (
            <p className={passwordMsg.type === "error" ? "admin-error" : "admin-success"}>{passwordMsg.text}</p>
          ) : null}
          <button className="admin-submit" type="submit" disabled={savingPassword}>
            {savingPassword ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
