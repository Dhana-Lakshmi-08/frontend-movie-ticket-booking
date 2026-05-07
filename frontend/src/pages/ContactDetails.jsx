import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ContactDetails() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Validation
  const validateForm = () => {
    let newErrors = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = "Full Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await axios.post("http://127.0.0.1:8000/api/contact/", {
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone
      });

      // Update booking data with contact information
      const existingBookingData = JSON.parse(localStorage.getItem('bookingData') || '{}');
      const updatedBookingData = {
        ...existingBookingData,
        user_name: formData.full_name,
        user_email: formData.email,
        user_phone: formData.phone,
        state_name: 'India' // Default, can be made dynamic later
      };
      localStorage.setItem('bookingData', JSON.stringify(updatedBookingData));

      alert("Contact saved");

      navigate("/confirm-booking");

    } catch (error) {
      const message = error.response?.data?.error || error.response?.data?.message || "Error saving contact";
      console.error(error.response?.data || error);
      alert(message);
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow p-4" style={{ width: "400px" }}>

        <h3 className="text-center mb-3">Contact Details</h3>

        <form onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="mb-3">
            <label>Full Name</label>
            <input
              type="text"
              name="full_name"
              className="form-control"
              value={formData.full_name}
              onChange={handleChange}
            />
            {errors.full_name && <small className="text-danger">{errors.full_name}</small>}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <small className="text-danger">{errors.email}</small>}
          </div>

          {/* Phone */}
          <div className="mb-3">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              className="form-control"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && <small className="text-danger">{errors.phone}</small>}
          </div>

          <button className="btn btn-primary w-100">
            Continue to Confirm Booking →
          </button>

        </form>
      </div>
    </div>
  );
}

export default ContactDetails;