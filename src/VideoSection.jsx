import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCirclePlay } from '@fortawesome/free-regular-svg-icons'
import './VideoSection.css'

export default function VideoSection() {
    return (
        <>
            <section className='container-fluid video-img d-flex justify-content-center align-items-center'>
                <div className='videoIconDiv'>
                    <div className='d-flex justify-content-center align-items-center'>
                        <span>
                            <a href='https://youtu.be/q5UWVgxt3gk?si=PKptAeEblvPGfifu' className='playIcon'><FontAwesomeIcon icon={faCirclePlay} /></a>
                        </span>
                    </div>
                    <h1 className='viewService py-4'>View Our Services By Watching This Short Video</h1>
                </div>
            </section>
        </>
    )
}