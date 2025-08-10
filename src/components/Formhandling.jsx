import React, { useState } from "react";
import "./styles.css";

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    feedback: "",
    rating: "5"
  });
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);

    // Reset after submission
    setFormData({
      name: "",
      email: "",
      phone: "",
      feedback: "",
      rating: "5"
    });

    setTimeout(() => setSubmitted(false), 3000); // Hide message after 3 sec
  };

  return (
    <div className="form-container">
      <h2>Feedback Form</h2>
      

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />

        <label>Phone:</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          required
        />

        <label>Feedback:</label>
        <textarea
          name="feedback"
          value={formData.feedback}
          onChange={handleChange}
          placeholder="Write your feedback"
          rows="4"
          required
        />

        <label>Rating:</label>
        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}
        >
          <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
          <option value="4">⭐⭐⭐⭐ Good</option>
          <option value="3">⭐⭐⭐ Average</option>
          <option value="2">⭐⭐ Poor</option>
          <option value="1">⭐ Very Poor</option>
        </select>

        <button type="submit">Submit Feedback</button>
      </form>
      {submitted && <p className="success-message">✅ Feedback Submitted!</p>}
    </div>
    
  );
}

export default FeedbackForm;
