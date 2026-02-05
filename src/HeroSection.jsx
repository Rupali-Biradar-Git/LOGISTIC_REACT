import React from 'react';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <React.Fragment>
      <section className='herosec'>
        <nav className='navbar navbar-expand-lg pt-5'>
          <section className='container'>
            {/* company logo */}
            <a href='#' className='navbar-brand logistics text-light'>Logistic</a>
            {/* mobile button */}
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            {/* menu */}
            <div className='navbar-collapse collapse' id='mynavigation'>
              <ul className='navbar-nav ms-auto'>
                <li className='nav-item px-3'>
                  <a className='nav-link text-light' href='#'>HOME</a>
                </li>
                <li className="nav-item px-3">
                  <a className="nav-link text-light" href="#">ABOUT US</a>
                </li>
                <li className="nav-item dropdown px-3">
                  <a className="nav-link dropdown-toggle text-light" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    SERVICE
                  </a>
                  <ul className="dropdown-menu dropdown dropdown-content">
                    <li><a className="dropdown-item" href="#">Air Freight</a></li>
                    <li><a className="dropdown-item" href="#">Ocean Freight</a></li>
                    <li><a className="dropdown-item" href="#">Ground Shipping</a></li>
                    <li><a className="dropdown-item" href="#">Warehousing</a></li>
                    <li><a className="dropdown-item" href="#">Storage</a></li>
                  </ul>
                </li>
                <li className="nav-item px-3">
                  <a className="nav-link text-light" href="#">INDUSTRIES</a>
                </li>
                <li className="nav-item px-3">
                  <a className="nav-link text-light" href="#">BLOG</a>
                </li>
                <li className="nav-item px-3">
                  <a className="nav-link text-light" href="#">CONTACT</a>
                </li>
              </ul>
            </div>
          </section>
        </nav>
        <div className='d-flex justify-content-center align-items-end h-50 pb-5'>
          <h1 className='display-2 fw-bolder text-light text-center hero-heading'>WORLDWIDE FREIGHT SERVICES</h1>
        </div>
        <div className='d-flex justify-content-center align-items-center getStarted-div'>
        <button type='button' className='btn get-started'>GET STARTED!</button>
        </div>
      </section>
    </React.Fragment>
  )
}