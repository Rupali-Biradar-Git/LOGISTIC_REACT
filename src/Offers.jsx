import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDollarSign, faPhone, faPlaneDeparture, faShip, faTruck } from '@fortawesome/free-solid-svg-icons';
import './Offer.css';

export default function Offers() {
    return (
        <React.Fragment>
            <section className='container'>
                <div className='row row-div'>
                    <div className="card col-12 col-md-4 text-center yellow-card">
                        <header className='d-flex justify-content-center align-items-center'>
                            <h2 className="card-img-top mt-5 mb-1 doller-icon white-text"><FontAwesomeIcon icon={faDollarSign} /></h2>
                        </header>
                        <div className="card-body p-4 mx-3">
                            <h5 className="card-title mb-3 white-text bestPrice">BEST PRICES</h5>
                            <p className="card-text white-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis ipsum odio minima tempora animi iure.</p>
                        </div>
                    </div>
                    <div className="card col-12 col-md-4 grey-card">
                        <div className="card-body">
                            <h5 className="card-title mt-5 mb-3 text-center white-text fs-4">GET FREE QUOTE</h5>
                            <div className='mb-3'>
                                <label className='form-label d-block white-text'>Name </label>
                                <input type='text' className='form-control input-offer' placeholder='Enter Name' />
                            </div>
                            <div>
                                <label className='form-label d-block white-text'>Email </label>
                                <input type='email' className='form-control input-offer' placeholder='Enter Email' />
                            </div>
                            <div>
                                <button type='button' className='btn mt-5 get-quote'>GET QUOTE</button>
                            </div>
                        </div>
                    </div>
                    <div className="card col-12 col-md-4 text-center yellow-card">
                        <header className='d-flex justify-content-center align-items-center'>
                            <h2 className="card-img-top mt-5 mb-1 doller-icon white-text"><FontAwesomeIcon icon={faPhone} /></h2>
                        </header>
                        <div className="card-body p-4 mx-3">
                            <h5 className="card-title mb-3 white-text bestPrice">24/7 SUPPORT</h5>
                            <p className="card-text white-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis ipsum odio minima tempora animi iure.</p>
                        </div>
                    </div>
                </div>
                <div className='my-5'>
                    <h2 className='d-flex justify-content-center align-items-center offer-heading'>WHAT WE OFFER</h2>
                    <p className='d-flex justify-content-center align-items-center offer-para'>Lorem ipsum dolor sit amet.</p>
                    <div className='d-flex justify-content-center align-items-center'>
                        <div className='hr-div'></div>
                    </div>
                </div>
                <div className='row learnMore-space'>
                    <div className='col-12 col-md-4 d-flex justify-content-center iconsDiv'>
                        <div className='pe-4 offer-icons'><FontAwesomeIcon icon={faPlaneDeparture} /></div>
                        <div>
                            <h3 className='air'>Air Freight</h3>
                            <p className='air-para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                            <a href='#' className='text-decoration-none learnMore'>Learn More</a>
                        </div>
                    </div>
                    <div className='col-12 col-md-4 d-flex justify-content-center iconsDiv'>
                        <div className='pe-4 offer-icons'><FontAwesomeIcon icon={faShip} /></div>
                        <div>
                            <h3 className='air'>Ocean Freight</h3>
                            <p className='air-para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                            <a href='#' className='text-decoration-none learnMore'>Learn More</a>
                        </div>
                    </div>
                    <div className='col-12 col-md-4 d-flex justify-content-center iconsDiv'>
                        <div className='pe-4 offer-icons'><FontAwesomeIcon icon={faTruck} /></div>
                        <div>
                            <h3 className='air'>Ground Shipping</h3>
                            <p className='air-para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                            <a href='#' className='text-decoration-none learnMore'>Learn More</a>
                        </div>
                    </div>
                </div>
            </section>
        </React.Fragment>
    )
}