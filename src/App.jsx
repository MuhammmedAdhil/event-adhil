import React from 'react';
import './App.css';
import Header from '/components/Header';
import Footer from '/components/Footer';
import Event from '/components/Event';
import Schedule from '/components/Schedule';

function App() {
  return (
    <div>
      <Header />
      <Event />
      <Schedule />
      <Footer />
    </div>
  );
}

export default App;