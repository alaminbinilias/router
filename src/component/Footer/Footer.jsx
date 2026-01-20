import React from 'react';
import './Footer.css'

const Footer = () => {
    return (
        <div>
            <h3>Thank you for visiting the website</h3>
            <h5>Terms & Conditions</h5>
            <div>
                <a className='sec' href="/">Google</a>
                <a className='sec' href="">Facebook</a>
                <a className='sec' href="">Instragram</a>
                <a className='sec' href="">Youtube</a>
            </div>
        </div>
    );
};

export default Footer;