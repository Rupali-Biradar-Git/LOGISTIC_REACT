import React from 'react';
import './Ourblog.css';

export default function Ourblog() {
    return (
        <>
            <section className='container'>
                <h2 className='d-flex justify-content-center align-items-center offer-heading'>OUR BLOG</h2>
                <p className='d-flex justify-content-center align-items-center offer-para'>See Our Daily News & Updates</p>
                <div className='d-flex justify-content-center align-items-center'>
                    <div className='hr-div'></div>
                </div>

                <div className='row divRow px-5'>
                    <figure className='col-12 col-md-6 ps-lg-5'>
                        <img src='./assets/images/illustration/blog_1.jpg' alt='' className='figure-img img-fluid blog-img' />
                        <figcaption className='figure-caption'>
                            <h3 className='warehouse-heading'>Warehousing Your Packages</h3>
                            <div className='wh-para'>by Theresa Winston • Jan 18, 2019 at 2:00 pm • <span className='wh-span'>News</span></div>
                            <p className='wh-lorem'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.</p>
                        </figcaption>
                    </figure>
                    <figure className='col-12 col-md-6 pe-lg-5'>
                        <img src='./assets/images/illustration/blog_2.jpg' alt='' className='figure-img img-fluid blog-img' />
                        <figcaption className='figure-caption'>
                            <h3 className='warehouse-heading'>Warehousing Your Packages</h3>
                            <div className='wh-para'>by Theresa Winston • Jan 18, 2019 at 2:00 pm • <span className='wh-span'>News</span></div>
                            <p className='wh-lorem'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.</p>
                        </figcaption>
                    </figure>
                </div>
            </section>
            <hr  className='hr'/>
            <h4 className='d-flex justify-content-center align-items-center try-yourself'>Try Our Services</h4>
            <div className='d-flex justify-content-center align-items-center btn-block'>
                <button type='button' className='btn getStarted'>GET STARTED!</button>
            </div>
        </>
    )
}