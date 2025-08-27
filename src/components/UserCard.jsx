import React from "react";

function UserCard({ user, onSelect }) {
  return (
    <div className="card" onClick={onSelect}>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
}

export default React.memo(UserCard);
