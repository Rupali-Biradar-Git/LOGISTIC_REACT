import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faXTwitter,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import "./Footer.css";

export default function Footer() {
  return (
    <>
      <section className="foot-sec">
        <div className="container pt-5 mt-5">
          <div className="d-flex justify-content-between flex-wrap cont-div">
            <div className="text-start div-one text-center">
              <h4 className="whiteText">Quick Links</h4>
              <menu className="p-0 lineHeight">
                <li className="whiteText">About Us</li>
                <li className="whiteText">Services</li>
                <li className="whiteText">Testimonials</li>
                <li className="whiteText">Contact Us</li>
              </menu>
            </div>
            <div className="text-start div-two text-center">
              <h4 className="whiteText">Products</h4>
              <menu className="p-0 lineHeight">
                <li className="whiteText">About Us</li>
                <li className="whiteText">Services</li>
                <li className="whiteText">Testimonials</li>
                <li className="whiteText">Contact Us</li>
              </menu>
            </div>
            <div className="text-start div-three text-center">
              <h4 className="whiteText">Features</h4>
              <menu className="p-0 lineHeight">
                <li className="whiteText">About Us</li>
                <li className="whiteText">Services</li>
                <li className="whiteText">Testimonials</li>
                <li className="whiteText">Contact Us</li>
              </menu>
            </div>
            <div className="text-start div-four">
              <div className="d-flex justify-content-evenly">
                <div className="text-center">
                  <h4 className="whiteText">Follow Us</h4>
                  <menu className="d-flex justify-content-evenly align-items-center p-0">
                    <li>
                      <a href="#" className="whiteText px-3">
                        <FontAwesomeIcon icon={faFacebookF} />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="whiteText px-3">
                        <FontAwesomeIcon icon={faXTwitter} />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="whiteText px-3">
                        <FontAwesomeIcon icon={faInstagram} />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="whiteText px-3">
                        <FontAwesomeIcon icon={faLinkedinIn} />
                      </a>
                    </li>
                  </menu>
                </div>
              </div>
            </div>
            <div className="text-start div-five">
              <div className="text-center">
                <h4 className="whiteText">Subscribe Newsletter</h4>
                <div className="input-group mb-3 px-3">
                  <input
                    type="emailt"
                    className="form-control email-input"
                    placeholder="Enter Email"
                  />
                  <button
                    className="btn btn-outline-secondary white-text"
                    type="button"
                    id="button-addon2"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
          <hr className="hr hrx" />
          <p className="d-flex justify-content-center align-items-center whiteText pb-5">
            Copyright ©2024 All rights reserved | This template is made with
            &hearts; by Rupali
          </p>
        </div>
      </section>
    </>
  );
}
