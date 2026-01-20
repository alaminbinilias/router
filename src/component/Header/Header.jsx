import React from 'react';
import { Link, Links, Outlet } from 'react-router';
import Footer from '../Footer/Footer';
import './Header.css'

const Header = () => {
    return (
        <div>
            <h2>This is Header</h2>
            <div>
                <Link className='style' to="/">Home</Link>
                <Link className='style' to="about">About</Link>
                <Link className='style' to="blog">Blog</Link>
                <Link className='style' to="success">Success</Link>
                <Link className='style' to="user">user</Link>
                <Link className='style' to='user1'>user1</Link>
            </div>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Header;