import React, { useState } from 'react';
import Navigation from './Navigation';
import Home from './Home';
import Chatbot from './ChatBot';
import Cadastro from './Cadastro';
import Footer from './Footer';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'chatbot':
        return <Chatbot />;
      case 'cadastro':
        return <Cadastro />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
