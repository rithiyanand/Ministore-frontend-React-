import React from "react";
import "./Header.css";
import { Link } from 'react-router-dom';




const Header = ()  => {

    return(
        
        <>


<nav class="navbar navbar-expand-lg sticky-top">
    <div class="container">
        <Link className="navbar-brand" to="/">MiniStore.</Link>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
            <i class="bi bi-list"></i>
        </button>

        <div class="collapse navbar-collapse" id="navbarContent">
            
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                <li class="nav-item"><Link className="nav-link nav-anim" to="/">Home</Link></li>
                <li class="nav-item"><Link className="nav-link nav-anim" to="/products">Products</Link></li>
                <li class="nav-item"><Link className="nav-link nav-anim" to="/iphone">iPhone</Link></li>
                <li class="nav-item"><Link className="nav-link nav-anim" to="/iwatch">iWatch</Link></li>
                <li class="nav-item"><Link className="nav-link nav-anim" to="/about">About</Link></li>
                <li class="nav-item"><Link className="nav-link nav-anim" to="/contact">Contact</Link></li>
            </ul>

            <div class="d-flex align-items-center nav-right">
                <div class="search-container">
                    <input type="text" class="search-bar" placeholder="Search..."/>
                </div>
                
                <div class="icon-group d-flex">
                    <Link to="/login" class="nav-icon" title="Login">
                        <i class="bi bi-person"></i>
                    </Link>
                    
                    <Link to="/cart" class="nav-icon position-relative" title="Cart">
                        <i class="bi bi-cart3"></i>
                    </Link>
                </div>
            </div>
        </div>
    </div>
</nav>

        </>
    )
};

export default Header