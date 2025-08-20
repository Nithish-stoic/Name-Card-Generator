import React from 'react';

function NameCard({ name, role, colorTheme }) {
  return (
    <div className="name-card" style={{ backgroundColor: colorTheme }}>
      <h3 className="card-name">{name}</h3>
      <p className="card-role">{role}</p>
    </div>
  );
}

export default NameCard;