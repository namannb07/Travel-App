import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './Component/Home';
import Navbar from './Component/Navbar';
import CardDetail from './Component/CardDetail';
import BookingForm from './Component/BookingForm';
import Dashboard from './Component/Admin/Dashboard';
import './App.css';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/card/:id" element={<CardDetail />} />
        <Route path="/booking/:id" element={<BookingForm />} />
        <Route path="/admin" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;