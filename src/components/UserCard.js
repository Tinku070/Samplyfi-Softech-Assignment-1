// src/components/UserCard.js
import React from "react";

function UserCard({ user, avatar }) {
  return (
    <div className="card h-100">
      <img src={avatar} className="card-img-top" alt={`${user.name} avatar`} />
      <div className="card-body">
        <h5 className="card-title">{user.name}</h5>
        <p className="mb-1"><strong>Email:</strong> {user.email}</p>
        <p className="mb-1"><strong>Phone:</strong> {user.phone}</p>
        <p className="mb-1"><strong>Company:</strong> {user.company?.name}</p>
        <p className="mb-1">
          <strong>Address:</strong> {user.address?.street}, {user.address?.suite}, {user.address?.city} - {user.address?.zipcode}
        </p>
        <a href={`http://${user.website}`} target="_blank" rel="noreferrer">Visit website</a>
      </div>
    </div>
  );
}

export default UserCard;   // 👈 this line is required
