import React from 'react'
import { Camera, Award, Heart, Target, Users, Zap } from 'lucide-react'
import './About.css'

const About = () => {
  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About Capture Moments</h1>
          <p>Preserving Your Precious Memories Since 2013</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="story">
        <div className="container">
          <div className="story-content">
            <div className="story-image">
              <div className="image-placeholder">
                <Camera size={60} />
              </div>
            </div>
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Capture Moments was founded in 2013 with a simple mission: to preserve life's most 
                precious memories through the art of photography. What started as a passion project 
                has grown into a full-service photography studio trusted by hundreds of clients.
              </p>
              <p>
                Our team of award-winning photographers brings together decades of combined experience, 
                artistic vision, and technical expertise. We believe that every moment tells a story, 
                and we're dedicated to capturing yours with authenticity and artistry.
              </p>
              <p>
                From intimate portraits to grand celebrations, we approach each project with the same 
                level of care and professionalism. Our commitment to excellence has earned us recognition 
                in the industry and, more importantly, the trust of our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <Heart size={36} />
              </div>
              <h3>Passion</h3>
              <p>
                We pour our heart into every shot, treating each project as if it were our own special moment.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Award size={36} />
              </div>
              <h3>Excellence</h3>
              <p>
                We strive for perfection in every aspect of our work, from composition to final delivery.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Users size={36} />
              </div>
              <h3>Collaboration</h3>
              <p>
                We work closely with our clients to understand their vision and bring it to life.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Zap size={36} />
              </div>
              <h3>Innovation</h3>
              <p>
                We stay ahead of trends and technology to deliver cutting-edge photography services.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Target size={36} />
              </div>
              <h3>Authenticity</h3>
              <p>
                We capture genuine moments and emotions, creating timeless images that feel real.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Camera size={36} />
              </div>
              <h3>Artistry</h3>
              <p>
                We blend technical skill with creative vision to produce stunning, artistic photographs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">
            Talented photographers dedicated to capturing your perfect moments
          </p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image">
                <Camera size={50} />
              </div>
              <h3>Sarah Johnson</h3>
              <p className="member-role">Lead Photographer</p>
              <p className="member-bio">
                With 15 years of experience, Sarah specializes in wedding and portrait photography. 
                Her work has been featured in numerous publications.
              </p>
            </div>

            <div className="team-member">
              <div className="member-image">
                <Camera size={50} />
              </div>
              <h3>Michael Chen</h3>
              <p className="member-role">Event Photographer</p>
              <p className="member-bio">
                Michael's dynamic approach to event photography captures the energy and emotion 
                of every celebration with precision and creativity.
              </p>
            </div>

            <div className="team-member">
              <div className="member-image">
                <Camera size={50} />
              </div>
              <h3>Emily Rodriguez</h3>
              <p className="member-role">Commercial Photographer</p>
              <p className="member-bio">
                Emily brings a keen eye for detail to commercial and product photography, 
                helping brands tell their story through stunning visuals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat-item">
              <h3>1000+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-item">
              <h3>25+</h3>
              <p>Awards Won</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
