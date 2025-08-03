import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css'; // import your media query

const Footer = () => {
  const phoneNumber = '+1 (555) 123-4567';
  const email = 'contact@samsung.com';
  const location = '123 Samsung St, Seoul, South Korea';

  return (
    <footer style={styles.footer} className="footer">
      <div style={styles.footerLeft}>
        <div style={styles.logoContainer}>
          <img src="/sam.jpg" alt="Samsung Logo" style={styles.logo} />
        </div>
        <h2 style={styles.title}>Samsung</h2>
        <p style={styles.description}>
          Leading global technology company delivering innovative products and solutions.
        </p>
      </div>

      <div style={styles.footerRight} className="footerRight">
        <div style={styles.linkSection} className="linkSection">
          <h3 style={styles.sectionTitle}>Quick Links</h3>
          <ul style={styles.linkList}>
            <li><Link to="/outlets" style={styles.link}>Our Outlets</Link></li>
            <li><Link to="/corporates" style={styles.link}>Corporate Members</Link></li>
            <li><Link to="/customers" style={styles.link}>Customer</Link></li>
            <li><Link to="/faq" style={styles.link}>FAQ</Link></li>
            <li><Link to="/events" style={styles.link}>Events</Link></li>
          </ul>
        </div>

        <div style={styles.contactSection} className="contactSection">
          <h3 style={styles.sectionTitle}>Contact</h3>
          <p>Phone: {phoneNumber}</p>
          <p>Email: <a href={`mailto:${email}`} style={styles.link}>{email}</a></p>
          <p>
            Location:{" "}
            <a
              href="https://www.google.com/maps/search/?api=1&query=123+Samsung+St,+Seoul,+South+Korea"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}
            >
              {location}
            </a>
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=123+Samsung+St,+Seoul,+South+Korea"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.mapLink}
          >
            <img
              src="https://maps.googleapis.com/maps/api/staticmap?center=123+Samsung+St,+Seoul,+South+Korea&zoom=15&size=300x200&maptype=roadmap&markers=color:red%7C123+Samsung+St,+Seoul,+South+Korea"
              alt="Samsung Office Location Map"
              style={styles.mapCard}
              className="mapCard"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    display: 'flex',
    flexWrap: 'wrap',
    width: '100%',
    backgroundColor: '#f5f5f5',
    borderTop: '1px solid #ddd',
    padding: '40px 20px',
    boxSizing: 'border-box',
    gap: '40px',
    justifyContent: 'space-between',
  },
  footerLeft: {
    flex: '1 1 300px',
    backgroundColor: '#1a1a1a',
    color: 'white',
    padding: '20px',
    boxSizing: 'border-box',
    borderRadius: '8px',
  },
  logoContainer: {
    marginBottom: '10px',
  },
  logo: {
    width: '100%',
    maxWidth: '150px',
    height: 'auto',
  },
  title: {
    margin: '10px 0',
  },
  description: {
    fontSize: '0.9rem',
    lineHeight: '1.4',
  },
  footerRight: {
    flex: '2 1 600px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '40px',
    alignItems: 'flex-start',
    color: '#333',
  },
  linkSection: {
    flex: '1 1 200px',
  },
  contactSection: {
    flex: '1 1 300px',
  },
  sectionTitle: {
    marginBottom: '10px',
  },
  linkList: {
    listStyleType: 'none',
    padding: 0,
    margin: 0,
  },
  link: {
    textDecoration: 'none',
    color: '#333',
    display: 'block',
    marginBottom: '8px',
  },
  mapCard: {
    width: '100%',
    maxWidth: '300px',
    height: '200px',
    borderRadius: '8px',
    marginTop: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    objectFit: 'cover',
  },
  mapLink: {
    display: 'inline-block',
    textDecoration: 'none',
  },
};

export default Footer;
