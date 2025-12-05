import React from 'react';
import './footer.css';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { CiLinkedin } from 'react-icons/ci';
import { AiOutlineYoutube } from 'react-icons/ai';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <h1>NDTin</h1>
      </div>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/Services">Inspection</Link>
        <Link to="/For_training">Institution</Link>
        <Link to="/About_us">About</Link>
        <Link to="/Contact_us">Contact</Link>
      </div>

      <div className="footer-social">
        <a href="#"><FaWhatsapp /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><CiLinkedin /></a>
        <a href="#"><AiOutlineYoutube /></a>
      </div>

      <div className="footer-bottom">
        <hr />
        <p>&copy; {new Date().getFullYear()} NDTin.in – All Rights Reserved</p>
      </div>
    </footer>
  );
};
