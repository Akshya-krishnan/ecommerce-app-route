import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import "../styles/contact.css";

export default function ContactU() {

  return (
    <div className="contact-hero">
      <div className="contact-overlay">
        <div className="container">
          <div className="row align-items-center min-vh-100">
          
            
            <div className="col-md-6 text-light">
              <span className="contact-line"></span>
              <h1 className="contact-title">Contact Us</h1>

              <p className="contact-desc">
                If you have any questions or need support, feel free to reach out.
                Our team is always ready to assist you.
              </p>
            </div>

            
            <div className="col-md-6 text-light contact-details">
              <h4 className="mb-4">Get in Touch 📞</h4>

              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <span>support@myshop.com</span>
              </div>

              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <span>+91 98765 43210</span>
              </div>

              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <span>Kannur, Kerala, India</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
