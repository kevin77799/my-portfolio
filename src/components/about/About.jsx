import React from 'react';
import './About.css';
import ProfileImage from '../../assets/profile.png'; // Changed this line to use your photo
import Resume from '../../assets/KEVIN_J.pdf';
import AboutBox from './AboutBox';

const About = () => {
    const downloadResume = async () => {
        window.open(Resume, '_blank');
    }

    return (
        <section className="about container section" id="about">
            <h2 className="section__title">About Me </h2>

            <div className="about__container grid">
                <img src={ProfileImage} alt="Kevin J" className='about__img' /> {/* Changed this line */}

                <div className="about__data grid">
                    <div className="about__info">
                        <p className="about__description">
                            I am a motivated and results-driven final year B.Tech student specializing in Information Technology, with a strong foundation in Python and AI. I am passionate about solving real-world problems by building intelligent web applications using LLMs, prompt engineering, and cloud tools.
                            <br /><br />
                            Currently, I am expanding my practical experience as an Agentic AI and Cloud Intern in Hyderabad, where I am focused on applying AI toolchains and prompt engineering strategies in a corporate environment.
                            <br /><br />
                            Here are a few of the key technologies I’ve been working with recently:
                        </p>
                        <ul className="about__list">
                            <li>Python (Advanced), JavaScript, SQL</li>
                            <li>LLMs & Prompt Engineering</li>
                            <li>RAG (Retrieval-Augmented Generation)</li>
                            <li>FastAPI & LangChain</li>
                            <li>AWS (Cloud Practitioner Certified)</li>
                            <li>Docker & Git</li>
                        </ul>
                        <button className="btn" onClick={downloadResume}>Download CV</button>
                    </div>
                </div>
            </div>

            <AboutBox />
        </section>
    )
}

export default About