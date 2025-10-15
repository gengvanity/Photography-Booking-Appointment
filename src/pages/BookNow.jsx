import React, { useState } from 'react'
import { Calendar, Clock, Camera, User, Mail, Phone, MessageSquare, CheckCircle } from 'lucide-react'
import './BookNow.css'

const BookNow = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    serviceType: '',
    date: '',
    time: '',
    location: '',
    guests: '',
    additionalInfo: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the booking data to a backend
    console.log('Booking submitted:', formData)
    setSubmitted(true)
    
    // Scroll to top to show success message
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      serviceType: '',
      date: '',
      time: '',
      location: '',
      guests: '',
      additionalInfo: ''
    })
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div className="booking-success">
        <div className="success-container">
          <div className="success-icon">
            <CheckCircle size={80} />
          </div>
          <h1>Booking Request Received!</h1>
          <p className="success-message">
            Thank you for choosing Capture Moments! We've received your booking request 
            and will contact you within 24 hours to confirm your appointment.
          </p>
          <div className="booking-details">
            <h3>Your Booking Details:</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <strong>Name:</strong>
                <span>{formData.firstName} {formData.lastName}</span>
              </div>
              <div className="detail-item">
                <strong>Email:</strong>
                <span>{formData.email}</span>
              </div>
              <div className="detail-item">
                <strong>Service:</strong>
                <span>{formData.serviceType}</span>
              </div>
              <div className="detail-item">
                <strong>Date:</strong>
                <span>{formData.date}</span>
              </div>
              <div className="detail-item">
                <strong>Time:</strong>
                <span>{formData.time}</span>
              </div>
              <div className="detail-item">
                <strong>Location:</strong>
                <span>{formData.location}</span>
              </div>
            </div>
          </div>
          <button onClick={resetForm} className="new-booking-btn">
            Make Another Booking
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="book-now">
      {/* Hero Section */}
      <section className="booking-hero">
        <div className="container">
          <h1>Book Your Photography Session</h1>
          <p>Fill out the form below and we'll get back to you within 24 hours</p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="booking-section">
        <div className="container">
          <div className="booking-layout">
            {/* Service Info Sidebar */}
            <div className="service-info">
              <h2>Our Services</h2>
              
              <div className="service-item">
                <Camera size={24} />
                <div>
                  <h3>Wedding Photography</h3>
                  <p>Starting at $2,500</p>
                </div>
              </div>

              <div className="service-item">
                <Camera size={24} />
                <div>
                  <h3>Portrait Session</h3>
                  <p>Starting at $350</p>
                </div>
              </div>

              <div className="service-item">
                <Camera size={24} />
                <div>
                  <h3>Event Photography</h3>
                  <p>Starting at $800</p>
                </div>
              </div>

              <div className="service-item">
                <Camera size={24} />
                <div>
                  <h3>Commercial Photography</h3>
                  <p>Custom pricing</p>
                </div>
              </div>

              <div className="info-box">
                <h3>What to Expect</h3>
                <ul>
                  <li>Confirmation within 24 hours</li>
                  <li>Pre-session consultation</li>
                  <li>Professional editing included</li>
                  <li>Digital gallery delivery</li>
                  <li>Print options available</li>
                </ul>
              </div>
            </div>

            {/* Booking Form */}
            <div className="booking-form-container">
              <h2>Appointment Details</h2>
              <form className="booking-form" onSubmit={handleSubmit}>
                {/* Personal Information */}
                <div className="form-section">
                  <h3>
                    <User size={20} />
                    Personal Information
                  </h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name *</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        placeholder="John"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">Last Name *</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

                {/* Session Details */}
                <div className="form-section">
                  <h3>
                    <Camera size={20} />
                    Session Details
                  </h3>
                  <div className="form-group">
                    <label htmlFor="serviceType">Service Type *</label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service</option>
                      <option value="Wedding Photography">Wedding Photography</option>
                      <option value="Portrait Session">Portrait Session</option>
                      <option value="Event Photography">Event Photography</option>
                      <option value="Commercial Photography">Commercial Photography</option>
                      <option value="Family Photography">Family Photography</option>
                      <option value="Maternity Photography">Maternity Photography</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="date">Preferred Date *</label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="time">Preferred Time *</label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a time</option>
                        <option value="9:00 AM">9:00 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="1:00 PM">1:00 PM</option>
                        <option value="2:00 PM">2:00 PM</option>
                        <option value="3:00 PM">3:00 PM</option>
                        <option value="4:00 PM">4:00 PM</option>
                        <option value="5:00 PM">5:00 PM</option>
                        <option value="6:00 PM">6:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="location">Location *</label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        placeholder="Studio or outdoor location"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="guests">Number of People</label>
                      <input
                        type="number"
                        id="guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        min="1"
                        placeholder="1"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="form-section">
                  <h3>
                    <MessageSquare size={20} />
                    Additional Information
                  </h3>
                  <div className="form-group">
                    <label htmlFor="additionalInfo">
                      Tell us about your vision (optional)
                    </label>
                    <textarea
                      id="additionalInfo"
                      name="additionalInfo"
                      value={formData.additionalInfo}
                      onChange={handleChange}
                      rows="5"
                      placeholder="Share any specific requirements, themes, or ideas you have in mind..."
                    ></textarea>
                  </div>
                </div>

                <button type="submit" className="submit-booking-btn">
                  <Calendar size={20} />
                  Submit Booking Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BookNow
