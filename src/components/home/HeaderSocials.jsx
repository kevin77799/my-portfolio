import React from 'react';
import { FaGithub, FaLinkedinIn, FaTwitter, FaInstagram, FaSnapchatGhost } from 'react-icons/fa';

const HeaderSocials = () => {
    return (
        <div className='home__socials'>
            <a href='https://github.com/kevin77799/' className='home__social-link' target='_blank' rel='noreferrer'>
                <FaGithub />
            </a>

            <a href='https://www.linkedin.com/in/kevin-j-512a47306/' className='home__social-link' target='_blank' rel='noreferrer'>
                <FaLinkedinIn />
            </a>

            <a href='https://www.instagram.com/kevin_jr_.96._?igsh=NGJtamdydWZjNW5h' className='home__social-link' target='_blank' rel='noreferrer'>
                <FaInstagram />
            </a>

            <a href='https://x.com/Cj75Do?t=iG05nwn9ZhblpxqpOmTRjg&s=09' className='home__social-link' target='_blank' rel='noreferrer'>
                <FaTwitter />
            </a>

            <a href='https://www.snapchat.com/add/kevinjr096' className='home__social-link' target='_blank' rel='noreferrer'>
                <FaSnapchatGhost />
            </a>
        </div>
    );
};

export default HeaderSocials;