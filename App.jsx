
import React, { useState } from "react";
import { motion } from "framer-motion";

const flavors = [
  "Watermelon", "Strawberry", "Raspberry", "Peach", "Orange", "Green Apple",
  "Cotton Candy", "Lychee", "Violet", "Jalapeno", "Hibiscus", "Pistachio",
  "Cantaloupe", "Cucumber", "Pear", "Blood Orange", "Cherry", "Key Lime",
  "Lime", "Tangerine", "Dragon Fruit", "Rose", "Pineapple", "Passion Fruit",
  "Blackberry", "Grape", "Guava", "Kiwi", "Pomegranate", "Elderflower",
  "Blueberry", "Plain Lemonade"
];

function App() {
  const [selectedFlavors, setSelectedFlavors] = useState([]);
  const [spinning, setSpinning] = useState(false);
  const [comboSize, setComboSize] = useState(2);
  const [drinkName, setDrinkName] = useState(null);

  const generateDrinkName = () => {
    const adjectives = ["Zesty", "Twisted", "Bubbly", "Chill", "Sunshine", "Electric", "Fizzy", "Frozen", "Sweet", "Spicy"];
    const nouns = ["Splash", "Storm", "Rush", "Burst", "Pop", "Zing", "Swirl", "Blast", "Spark", "Glow"];
    const number = Math.floor(Math.random() * 250000);
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    return `${adj} ${noun} #${number}`;
  };

  const spinWheel = () => {
    setSpinning(true);
    setSelectedFlavors([]);
    setDrinkName(null);
    const spinTime = 2000;
    setTimeout(() => {
      let indices = new Set();
      while (indices.size < comboSize) {
        indices.add(Math.floor(Math.random() * flavors.length));
      }
      const combo = Array.from(indices).map(i => flavors[i]);
      setSelectedFlavors(combo);
      setDrinkName(generateDrinkName());
      setSpinning(false);
    }, spinTime);
  };

  return (
    <div style={{ backgroundColor: '#FEF3C7', minHeight: '100vh', textAlign: 'center', padding: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#D97706' }}>
        🍋 Lemon Loraine's Flavor Picker 🍋
      </h1>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ marginRight: '1rem', fontWeight: 'bold', color: '#92400E' }}>Choose combo size:</label>
        <select
          value={comboSize}
          onChange={(e) => setComboSize(Number(e.target.value))}
          style={{ padding: '0.5rem', borderRadius: '5px', fontWeight: 'bold' }}
        >
          <option value={1}>1 Flavor</option>
          <option value={2}>2 Flavors</option>
          <option value={3}>3 Flavors</option>
        </select>
      </div>

      <motion.div
        animate={{ rotate: spinning ? 1440 : 0 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        style={{
          width: '280px',
          height: '280px',
          margin: '2rem auto',
          borderRadius: '50%',
          border: '10px solid #FACC15',
          backgroundColor: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '600',
          color: '#92400E',
          fontSize: '1.1rem',
          textAlign: 'center',
          padding: '1rem',
          boxShadow: '0px 4px 10px rgba(0,0,0,0.1)'
        }}
      >
        {spinning
          ? "Spinning..."
          : selectedFlavors.length
            ? selectedFlavors.join(" + ")
            : `Pick ${comboSize} Flavor${comboSize > 1 ? "s" : ""}!`}
      </motion.div>

      {drinkName && !spinning && (
        <p style={{ fontWeight: 'bold', fontSize: '1.25rem', color: '#16A34A', marginTop: '1rem' }}>
          Your Custom Drink Name: <br />
          <span style={{ fontSize: '1.5rem' }}>{drinkName}</span>
        </p>
      )}

      <button
        onClick={spinWheel}
        disabled={spinning}
        style={{
          backgroundColor: '#FBBF24',
          padding: '0.75rem 2rem',
          border: 'none',
          fontSize: '1rem',
          borderRadius: '8px',
          fontWeight: 'bold',
          color: 'white',
          cursor: 'pointer'
        }}
      >
        {spinning ? "Spinning..." : `🎡 Spin the ${comboSize}-Flavor Wheel`}
      </button>
    </div>
  );
}

export default App;
