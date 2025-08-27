import React from 'react';
import './Footer.css'; // Optional: Create this CSS file for custom styling

const Footer = () => {
    return (
        <footer className="small-footer">
            <div className="footer-container">
                <p>&copy; {new Date().getFullYear()} Company Name. All rights reserved.</p>
                <div className="social-icons">
                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                    <a href="#"><i className="fab fa-instagram"></i></a>
                    <a href="#"><i className="fab fa-linkedin-in"></i></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
