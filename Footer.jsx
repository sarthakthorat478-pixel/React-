import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="zomato-footer">
      <div className="footer-top">

        <h1 className="logo">zomato</h1>

        <div className="footer-columns">

          <div>
            <h4>ABOUT ZOMATO</h4>
            <p>Who We Are</p>
            <p>Blog</p>
            <p>Work With Us</p>
            <p>Investor Relations</p>
            <p>Report Fraud</p>
            <p>Contact Us</p>
          </div>

          <div>
            <h4>ZOMAVERSE</h4>
            <p>Zomato</p>
            <p>Blinkit</p>
            <p>District</p>
            <p>Feeding India</p>
            <p>Hyperpure</p>
            <p>Zomato Live</p>
          </div>

          <div>
            <h4>FOR RESTAURANTS</h4>
            <p>Partner With Us</p>
            <p>Apps For You</p>
          </div>

          <div>
            <h4>LEARN MORE</h4>
            <p>Privacy</p>
            <p>Security</p>
            <p>Terms</p>
          </div>

          <div>
            <h4>SOCIAL LINKS</h4>

            <div className="social-icons">
              <span>in</span>
              <span>ig</span>
              <span>x</span>
              <span>yt</span>
              <span>fb</span>
            </div>

            <button className="store-btn">Download on App Store</button>
            <button className="store-btn">Get it on Google Play</button>
          </div>

        </div>

        <hr />

        <p className="copyright">
          By continuing past this page, you agree to our Terms of Service,
          Cookie Policy, Privacy Policy and Content Policies.
          © 2026 Zomato™ Ltd. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
