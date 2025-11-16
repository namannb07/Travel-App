import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const BookingForm = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:1234/book', {
        ...formData,
        cardId: id,
      });
      console.log('Booking successful:', response.data);
      // Optionally, redirect the user or show a success message
    } catch (error) {
      console.error('Error booking:', error);
      // Optionally, show an error message to the user
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Booking Form</h2>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        required
      />
      <button type="submit">Submit Booking</button>
    </form>
  );
};

export default BookingForm;
