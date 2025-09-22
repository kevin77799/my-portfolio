import React from 'react';
import { RiAwardLine, RiBriefcase2Line, RiStackLine } from 'react-icons/ri';

const AboutBox = () => {
    return (
        <div className="about__boxes grid">
            <div className="about__box">
                <RiStackLine className='about__icon' />
                <div>
                    <h3 className="about__title">10+</h3>
                    <span className="about__subtitle">Completed Projects</span>
                </div>
            </div>

            <div className="about__box">
                <RiAwardLine className='about__icon' />
                <div>
                    <h3 className="about__title">1</h3>
                    <span className="about__subtitle">AWS Certification</span>
                </div>
            </div>

            <div className="about__box">
                <RiBriefcase2Line className='about__icon' />
                <div>
                    <h3 className="about__title">3</h3>
                    <span className="about__subtitle">Internships</span>
                </div>
            </div>
        </div>
    )
}

export default AboutBox;
