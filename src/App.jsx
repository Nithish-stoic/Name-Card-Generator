import React, { useState } from 'react';
import NameCardForm from './components/NameCardForm';
import NameCard from './components/NameCard';     
import './index.css'; 

function App() {
 
  const [cards, setCards] = useState([]);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const [colorTheme, setColorTheme] = useState('#ADD8E6');

  const handleAddCard = () => {
    
    const newCard = {
      id: Date.now(), 
      name,
      role,
      colorTheme,
    };
    setCards([...cards, newCard]); 

   
    setName('');
    setRole('');
    setColorTheme('#ADD8E6');
  };

  const handlePrint = () => {
 
    window.print();
  };

  return (
    <div className="app-container">
      <h1>Name Card Generator</h1>

      <NameCardForm
        name={name}
        setName={setName}
        role={role}
        setRole={setRole}
        colorTheme={colorTheme}
        setColorTheme={setColorTheme}
        onAddCard={handleAddCard} 
      />

      {cards.length > 0 && (
        <button onClick={handlePrint} className="print-button">
          Print All Cards
        </button>
      )}

      <div className="cards-container">
        {cards.map((card) => (
          <NameCard
            key={card.id} 
            name={card.name}
            role={card.role}
            colorTheme={card.colorTheme}
          />
        ))}
      </div>
    </div>
  );
}

export default App;