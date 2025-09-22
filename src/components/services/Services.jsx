import React from 'react';
import './Services.css';
import Image1 from '../../assets/service-1.svg'
import Image2 from '../../assets/service-2.svg'
import Image3 from '../../assets/service-3.svg'

const data = [
    {
        id: 1,
        image: Image1,
        title: "Agentic AI Development",
        description:
            "Designing and building intelligent AI agents using LLMs, LangChain, and custom toolchains to automate complex tasks.",
    },
    {
        id: 2,
        image: Image2,
        title: "Cloud Solutions (AWS)",
        description:
            "Leveraging AWS cloud services for deploying, managing, and scaling robust and secure backend applications.",
    },
    {
        id: 3,
        image: Image3,
        title: "Full Stack Development",
        description:
            "Creating high-performance, scalable APIs and user-friendly frontends using Python, FastAPI, and modern JavaScript frameworks.",
    },
];

const Services = () => {
    return (
        <section className="services container section" id="services">
            <h2 className="section__title">Services</h2>

            <div className="services__container grid">
                {data.map(({ id, image, title, description }) => {
                    return (
                        <div className="services__card" key={id}>
                            <img src={image} alt='' className='services__img' width="80" />

                            <h3 className="services__title">{title}</h3>
                            <p className="services__description">{description}</p>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default Services