import React, { useEffect, useState } from 'react';
import { basic_dapp_backend as backend } from './declarations/basic_dapp_backend/index.js';

function App() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");
  
  useEffect(() => {
    backend.read_all().then(setItems);
    const cached = JSON.parse(localStorage.getItem("items") || "[]");
    if (cached.length) setItems(cached);
  }, []);
  
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);
  
  const create = async () => {
    const id = await backend.create(text);
    setItems([...items, { id: Number(id), content: text }]);
    setText("");
  };
  const updateItem = async (id) => {
    const newText = prompt("New content?");
    if (newText) {
      await backend.update_item(id, newText);
      setItems(items.map((it) => (it.id === id ? { ...it, content: newText } : it)));
    }
  };
  const deleteItem = async (id) => {
    await backend.delete_item(id);
    setItems(items.filter((it) => it.id !== id));
  };
  
  console.log('backend:', backend);
  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">ICP LocalNet CRUD</h1>
      <div className="flex mb-4">
        <input
          className="border p-2 flex-grow mr-2"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4" onClick={create}>
          Add
        </button>
      </div>
      <ul>
        {items.map((it) => (
          <li key={it.id} className="flex justify-between mb-2">
            <span>{it.content}</span>
            <div>
              <button className="mr-2" onClick={() => updateItem(it.id)}>
                ✏️
              </button>
              <button onClick={() => deleteItem(it.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
