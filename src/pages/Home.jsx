import React from 'react'
import { Link } from 'react-router-dom'
import { Camera, Award, Users, Heart, ArrowRight } from 'lucide-react'
import './Home.css'

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Capture Your Perfect Moments</h1>
          <p className="hero-subtitle">
            Professional photography services for weddings, portraits, events, and more
          </p>
          <Link to="/book" className="hero-btn">
            Book Your Session <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            We specialize in capturing life's most precious moments
          </p>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <Heart size={40} />
              </div>
              <h3>Wedding Photography</h3>
              <p>Capture the magic of your special day with stunning, timeless photos that tell your love story.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <Users size={40} />
              </div>
              <h3>Portrait Sessions</h3>
              <p>Professional portraits for individuals, families, and corporate headshots that showcase your best self.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <Camera size={40} />
              </div>
              <h3>Event Photography</h3>
              <p>From corporate events to celebrations, we document every important moment with precision and artistry.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <Award size={40} />
              </div>
              <h3>Commercial Photography</h3>
              <p>High-quality product and commercial photography to elevate your brand and marketing materials.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose">
        <div className="container">
          <div className="why-choose-content">
            <div className="why-choose-text">
              <h2>Why Choose Capture Moments?</h2>
              <ul className="features-list">
                <li>
                  <Award size={24} />
                  <div>
                    <h4>Award-Winning Photographers</h4>
                    <p>Our team has received numerous accolades for excellence in photography</p>
                  </div>
                </li>
                <li>
                  <Camera size={24} />
                  <div>
                    <h4>Professional Equipment</h4>
                    <p>State-of-the-art cameras and lighting for perfect shots every time</p>
                  </div>
                </li>
                <li>
                  <Heart size={24} />
                  <div>
                    <h4>Personalized Service</h4>
                    <p>We work closely with you to understand your vision and bring it to life</p>
                  </div>
                </li>
                <li>
                  <Users size={24} />
                  <div>
                    <h4>10+ Years Experience</h4>
                    <p>Over a decade of capturing precious moments for satisfied clients</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="why-choose-image">
              <div className="image-placeholder">
                <Camera size={80} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Create Beautiful Memories?</h2>
          <p>Book your photography session today and let us capture your story</p>
          <Link to="/book" className="cta-btn">
            Schedule Your Session
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
