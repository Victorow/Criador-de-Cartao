// Arquivo: src/App.js

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Menu from './pages/Menu';
import Generator from './pages/Generator';
import CardViewer from './pages/CardViewer';
import LoadingScreen from './components/LoadingScreen';

import './App.css'; 

function App() {
  const [cardList, setCardList] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const addCard = (newCard) => {
    setCardList(prevList => [{ ...newCard, id: Date.now() }, ...prevList]);
  };

  const deleteCard = (id) => {
    setCardList(prevList => prevList.filter(card => card.id !== id));
  };
  
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : ''}`}>
      <Router>
        <Routes>
          {/* 👇 ADICIONE AS PROPS 'isDarkMode' E 'toggleDarkMode' AQUI 👇 */}
          <Route 
            path="/" 
            element={<Menu isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />} 
          />
          <Route 
            path="/generator" 
            element={<Generator addCard={addCard} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />} 
          />
          <Route 
            path="/cards" 
            element={<CardViewer cardList={cardList} deleteCard={deleteCard} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />} 
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;