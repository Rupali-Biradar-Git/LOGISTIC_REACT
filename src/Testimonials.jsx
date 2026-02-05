import React from 'react';
import "./Testimonials.css"

export default function Testimonials() {
    return (
        <>
            <section>
                <h2 className='d-flex justify-content-center align-items-center offer-heading pt-5 mt-5'>TESTIMONIALS</h2>
                <div className='d-flex justify-content-center align-items-center'>
                        <div className='hr-div'></div>
                    </div>
                <center>
                    <div className='col-lg-8 testi-div'>
                        <div id="carouselExample" className="carousel slide">
                            <div className="carousel-inner">
                                <div className="carousel-item active">
                                    <img src='./assets/images/illustration/person_2.jpg' className='rounded-circle' height={100} width={100} />
                                    <p className='pt-3 john'>Christine Aguilar</p>
                                    <p className='col-lg-5 fst-italic testi-para'>“Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur unde reprehenderit aperiam quaerat fugiat repudiandae explicabo animi minima fuga beatae illum eligendi incidunt consequatur. Amet dolores excepturi earum unde iusto.”</p>
                                </div>
                                <div className="carousel-item">
                                    <img src='./assets/images/illustration/person_3.jpg' className='rounded-circle' height={100} width={100} />
                                    <p className='pt-3 john'>John Smith</p>
                                    <p className='col-lg-5 fst-italic testi-para'>“Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur unde reprehenderit aperiam quaerat fugiat repudiandae explicabo animi minima fuga beatae illum eligendi incidunt consequatur. Amet dolores excepturi earum unde iusto.”</p>
                                </div>
                                <div className="carousel-item">
                                    <img src='./assets/images/illustration/person_4.jpg' className='rounded-circle' height={100} width={100} />
                                    <p className='pt-3 john'>Robert Spears</p>
                                    <p className='col-lg-5 fst-italic testi-para'>“Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur unde reprehenderit aperiam quaerat fugiat repudiandae explicabo animi minima fuga beatae illum eligendi incidunt consequatur. Amet dolores excepturi earum unde iusto.”</p>
                                </div>
                                <div className="carousel-item">
                                    <img src='./assets/images/illustration/person_5.jpg' className='rounded-circle' height={100} width={100} />
                                    <p className='pt-3 john'>Bruce Rogers</p>
                                    <p className='col-lg-5 fst-italic testi-para'>“Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur unde reprehenderit aperiam quaerat fugiat repudiandae explicabo animi minima fuga beatae illum eligendi incidunt consequatur. Amet dolores excepturi earum unde iusto.”</p>
                                </div>
                            </div>
                            <button className="carousel-control-prev p-2" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                                <i className="bi bi-caret-left bg-dark border rounded-circle p-2"></i>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                                <i className="bi bi-caret-right bg-dark border rounded-circle p-2"></i>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
                </center>
                <hr className='hr'/> 
            </section>
        </>
    )
}