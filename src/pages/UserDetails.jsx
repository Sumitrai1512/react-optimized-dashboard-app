import React from "react";

export default function UserDetails({ user }) {
  return (
    <div className="details">
      <h2>{user.name}</h2>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Username:</b> {user.username}</p>
    </div>
  );
}
