import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [items, setItems] = useState([]);

  // 1. Backend එකෙන් දත්ත ලබා ගැනීම (GET)
  useEffect(() => {
    // Backend එකේ port එක 5001 නම් මෙතනත් 5001 විය යුතුයි
    axios.get('http://localhost:5001/items')
      .then(res => setItems(res.data))
      .catch(err => console.log("Data fetching error: ", err));
  }, []);

  // 2. Form එක Submit කරන විට දත්ත යැවීම (POST)
  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = { itemName: name, itemPrice: price };

    axios.post('http://localhost:5001/items/add', newItem)
      .then(() => {
        alert("Item Added Successfully! ✅");
        window.location.reload(); // දත්ත update වූ පසු page එක refresh කිරීමට
      })
      .catch(err => alert("Error adding item ❌"));
  };

  return (
    <div style={{ padding: '50px', fontFamily: 'Arial' }}>
      <h1>MERN Lab Test Practice</h1>
      
      {/* Form එක */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <input 
          placeholder="Item Name" 
          value={name}
          onChange={(e) => setName(e.target.value)} 
          required 
        /><br/><br/>
        <input 
          placeholder="Price" 
          type="number" 
          value={price}
          onChange={(e) => setPrice(e.target.value)} 
          required 
        /><br/><br/>
        <button type="submit">Submit Data</button>
      </form>

      <hr />

      {/* දත්ත පෙන්වන ලැයිස්තුව */}
      <h3>Current Inventory (From MongoDB)</h3>
      <ul>
        {items.length > 0 ? (
          items.map(item => (
            <li key={item._id}>
              <strong>{item.itemName}</strong> - Rs. {item.itemPrice}
            </li>
          ))
        ) : (
          <p>No items found. Add some!</p>
        )}
      </ul>
    </div>
  );
}

export default App;