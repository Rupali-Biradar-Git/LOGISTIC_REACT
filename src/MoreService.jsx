import React from 'react';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlaneDeparture, faShip, faTruck, faTruckFront, faWarehouse, faBox, faArrowLeftLong } from '@fortawesome/free-solid-svg-icons';
import './MoreService.css';


export default function MoreService() {

    const options = {
        loop: true,
        margin: 0,
        nav: true,
        dots: false,
        autoplay: true,
        autoplayHoverPause: true,
        navText: ["&#8592;", "&#8594;"],
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            1000: {
                items: 4
            }
        }
    };

    return (
        <React.Fragment>
            <div className='carouselDiv'>
                <div className='App'>
                    <OwlCarousel className='owl-theme' {...options}>
                        <div className='item'>
                            <div className='wrapper'>
                                <img src="./assets/images/illustration/img_1.jpg" alt="img" className="image" />
                                <div className="overlay">
                                    <div className="text">Storage</div>
                                    <div className="text-width mx-auto text-light pt-4 pb-5 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi rem aliquam voluptatem ad esse!</div>
                                </div>
                            </div>
                        </div>
                        <div className='item'>
                            <div className='wrapper'>
                                <img src="./assets/images/illustration/img_2.jpg" alt="img" className="image" />
                                <div className="overlay">
                                    <div className="text">Air Transports</div>
                                    <div className="text-width mx-auto text-light pt-4 pb-5 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi rem aliquam voluptatem ad esse!</div>
                                </div>
                            </div>
                        </div>
                        <div className='item'>
                            <div className='wrapper'>
                                <img src="./assets/images/illustration/img_3.jpg" alt="img" className="image" />
                                <div className="overlay">
                                    <div className="text">Cargo Transports</div>
                                    <div className="text-width mx-auto text-light pt-4 pb-5 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi rem aliquam voluptatem ad esse!</div>
                                </div>
                            </div>
                        </div>
                        <div className='item'>
                            <div className='wrapper'>
                                <img src="./assets/images/illustration/img_4.jpg" alt="img" className="image" />
                                <div className="overlay">
                                    <div className="text">Cargo Ships</div>
                                    <div className="text-width mx-auto text-light pt-4 pb-5 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi rem aliquam voluptatem ad esse!</div>
                                </div>
                            </div>
                        </div>
                        <div className='item'>
                            <div className='wrapper'>
                                <img src="./assets/images/illustration/img_5.jpg" alt="img" className="image" />
                                <div className="overlay">
                                    <div className="text">Ware Houses</div>
                                    <div className="text-width mx-auto text-light pt-4 pb-5 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi rem aliquam voluptatem ad esse!</div>
                                </div>
                            </div>
                        </div>
                    </OwlCarousel>
                </div>
            </div>
            <div className='container'>
                <div>
                    <h4 className='d-flex justify-content-center align-items-center offer-heading'>MORE SERVICES</h4>
                    <p className='d-flex justify-content-center align-items-center offer-para'>We Offer The Following Services</p>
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
                        <div className='pe-4 offer-icons'><FontAwesomeIcon icon={faTruckFront} /></div>
                        <div>
                            <h3 className='air'>Ground Shipping</h3>
                            <p className='air-para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                            <a href='#' className='text-decoration-none learnMore'>Learn More</a>
                        </div>
                    </div>
                    <div className='col-12 col-md-4 d-flex justify-content-center iconsDiv'>
                        <div className='pe-4 offer-icons'><FontAwesomeIcon icon={faWarehouse} /></div>
                        <div>
                            <h3 className='air'>Warehousing</h3>
                            <p className='air-para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                            <a href='#' className='text-decoration-none learnMore'>Learn More</a>
                        </div>
                    </div>
                    <div className='col-12 col-md-4 d-flex justify-content-center iconsDiv'>
                        <div className='pe-4 offer-icons'><FontAwesomeIcon icon={faBox} /></div>
                        <div>
                            <h3 className='air'>Storage</h3>
                            <p className='air-para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                            <a href='#' className='text-decoration-none learnMore'>Learn More</a>
                        </div>
                    </div>
                    <div className='col-12 col-md-4 d-flex justify-content-center iconsDiv'>
                        <div className='pe-4 offer-icons'><FontAwesomeIcon icon={faTruck} /></div>
                        <div>
                            <h3 className='air'>Delivery Van</h3>
                            <p className='air-para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                            <a href='#' className='text-decoration-none learnMore'>Learn More</a>
                        </div>
                    </div>
                </div>
            </div>
        </React.Fragment>
    )
}