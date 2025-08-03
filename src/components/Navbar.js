import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <img
          src="/sam.jpg"
          alt="Logo"
          style={styles.logo}
        />
        <div style={styles.links}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/products" style={styles.link}>Products</Link>
          <Link to="/services" style={styles.link}>Services</Link>
          <Link to="/aboutus" style={styles.link}>About Us</Link>
        </div>
      </div>

    </nav>
  );
};

// Styles
const styles = {
  nav: {
    padding: '20px 30px',
    backgroundColor: 'black',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap', // important for small screens
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  logo: {
    height: '85px',
    marginRight: '20px',
  },
  links: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1rem',
  },
  
};

export default Navbar;
