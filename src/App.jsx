import React from 'react';
import HeroSection from './HeroSection';
import Offers from './Offers';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import MoreService from './MoreService';
import VideoSection from './VideoSection';
import Testimonials from './Testimonials';
import Ourblog from './Ourblog';
import Footer from './Footer'

export default function App(){
    return(
        <React.Fragment>
            <HeroSection/>
            <Offers/>
            <MoreService/>
            <VideoSection/>
            <Testimonials/>
            <Ourblog/>
            <Footer/>
        </React.Fragment>
    )
}