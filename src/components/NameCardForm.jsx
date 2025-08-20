import React from 'react';

function NameCardForm({ name, setName, role, setRole, colorTheme, setColorTheme, onAddCard }) {

  const handleSubmit = (e) => {
    e.preventDefault(); 
 
    if (name.trim() && role.trim()) {
      onAddCard(); 
    } else {
     
      alert('Please enter both name and role.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="name-card-form">
      <h2>Create Your Name Card</h2>
      <div className="form-group">
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Enter name"
          required 
        />
      </div>
      <div className="form-group">
        <label htmlFor="role">Role:</label>
        <input
          type="text"
          id="role"
          value={role} 
          onChange={(e) => setRole(e.target.value)} 
          placeholder="Enter role"
          required 
        />
      </div>
      <div className="form-group">
        <label htmlFor="colorTheme">Color Theme:</label>
        <input
          type="color" 
          id="colorTheme"
          value={colorTheme} 
          onChange={(e) => setColorTheme(e.target.value)} 
        />
      </div>
      <button type="submit" className="add-card-button">Add Card</button>
    </form>
  );
}

export default NameCardForm;
