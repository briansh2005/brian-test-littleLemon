import { useState } from 'react';
import './BookingPage.css'; 

export default function BookingPage() {
  const [formData, setFormData] = useState({
    resDate: '',
    resTime: '17:00',
    guests: 1,
    occasion: 'Birthday'
  });
   // State storage to keep live user feedback validation blocks
  const [errors, setErrors] = useState({});
   const validateForm = (data) => {
    let tempErrors = {};
    const today = new Date().toISOString().split('T')[0];
    // 1. Date Check Rule
    if (!data.resDate) {
      tempErrors.resDate = "Please choose a booking date.";
    } else if (data.resDate < today) {
      tempErrors.resDate = "You cannot pick a date in the past!";
    }
    // 2. Capacity Check Rule
    if (data.guests < 1) {
      tempErrors.guests = "You must book for at least 1 guest.";
    } else if (data.guests > 10) {
      tempErrors.guests = "For parties larger than 10, please contact the restaurant directly.";
    }
     setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0; // Returns true if no errors exist
  };
   const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...formData, [name]: value };
    setFormData(updatedData);

    // Clear the error live if user fixes it
    if (errors[name]) {
      validateForm(updatedData);
    }
  };
   const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm(formData)) {
      alert(`Success! Table Reserved on ${formData.resDate} at ${formData.resTime}.`);
      setErrors({});
    }
  };
   return (
    <div className="reservation-container">
      <h1 className="section-title">Book a Table</h1>
      <p className="paragraph-text">
        Experience traditional Mediterranean recipes crafted meticulously with love.
      </p>
       <form className="booking-form" onSubmit={handleSubmit} noValidate>

        {/* Date Container Field With Errors Handler */}
        <div className={`form-group ${errors.resDate ? 'has-error' : ''}`}>
          <label htmlFor="resDate" className="category-title">Choose Date</label>
          <input
            type="date"
            id="resDate"
            name="resDate"
            value={formData.resDate}
            onChange={handleChange}
          />
          {errors.resDate && <span className="error-message-text">{errors.resDate}</span>}
        </div>
        {/* Time Container Selection Dropdown */}
        <div className="form-group">
          <label htmlFor="resTime" className="category-title">Choose Time</label>
          <select id="resTime" name="resTime" value={formData.resTime} onChange={handleChange}>
            <option>17:00</option>
            <option>18:00</option>
            <option>19:00</option>
            <option>20:00</option>
            <option>21:00</option>
            <option>22:00</option>
          </select>
        </div>
         {/* Guest Selector Field Container With Errors Handler */}
        <div className={`form-group ${errors.guests ? 'has-error' : ''}`}>
          <label htmlFor="guests" className="category-title">Number of Guests</label>
          <input
            type="number"
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
          />
          {errors.guests && <span className="error-message-text">{errors.guests}</span>}
        </div>
         {/* Occasion Label Container Dropdown */}
        <div className="form-group">
          <label htmlFor="occasion" className="category-title">Occasion</label>
          <select id="occasion" name="occasion" value={formData.occasion} onChange={handleChange}>
            <option>Birthday</option>
            <option>Anniversary</option>
          </select>
        </div>
         <button type="submit" className="submit-btn">
          Confirm Reservation
        </button>
      </form>
    </div>
  );
}