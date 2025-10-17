import React from 'react';

// Functional component that takes props
function UserCard({ name, age, bio }) {
  const cardStyle = {
    border: '2px solid #ccc',
    borderRadius: '12px',
    padding: '20px',
    width: '250px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
    backgroundColor: '#f9f9f9',
    fontFamily: 'Arial, sans-serif',
  };

  const nameStyle = { fontSize: '1.5em', color: '#333', marginBottom: '8px' };
  const ageStyle = { color: '#555', marginBottom: '10px' };
  const bioStyle = { fontStyle: 'italic', color: '#666' };

  return (
    <div style={cardStyle}>
      <h2 style={nameStyle}>{name}</h2>
      <p style={ageStyle}>Age: {age}</p>
      <p style={bioStyle}>{bio}</p>
    </div>
  );
}

export default UserCard;