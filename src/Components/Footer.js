import React from "react";
import { Link } from 'react-router-dom';
import "../styles/Footer.css";

 function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Bookfy</h3>
        <p>Where every story finds its reader.</p>

        <div className="footer-info">
          <p><strong>📍 Address:</strong> Nabatieh, Highway Street</p>
          <p><strong>📧 Email:</strong> bookfy@gmail.com</p>
          <p><strong>📞 Phone:</strong> +961 70 123 456</p>
        </div>

        <div className="footer-links">
          <Link to = "/"> Home </Link>
          <Link to = "Shop"> Shop </Link>
          <Link to = "About"> About </Link>     
          <Link to = "Contact"> Contact </Link>      
        </div>

        <p className="footer-copy">&copy; Bookfy. All rights reserved.</p>
      </div>
    </footer>
  );
}
export default Footer