import React from "react";
import "./About.css";
import png from "../assets/images/insta-item3.jpg"


const About = () => {

    return (
            
        <>

<header class="about-hero-section">
    <div class="container text-center">
        <span class="top-label"></span>
        <h1 class="about-main-title mt-3">ABOUT <span class="text-teal">MINISTORE</span></h1>
        <div class="title-divider-dark"></div>
        <p class="about-lead text-muted mx-auto">We bridge the gap between innovation and your lifestyle by providing premium tech products with a commitment to quality.</p>
    </div>
</header>

<section class="mission-section">
    <div class="container">
        <div class="row align-items-center g-5">
            <div class="col-lg-6">
                <div class="about-image-wrapper">
                    <img src={png} class="img-fluid rounded-4 shadow-lg" alt="Tech Focus"/>
                </div>
            </div>
            <div class="col-lg-6">
                <h2 class="section-title mb-4">Our Mission</h2>
                <div class="mission-text">
                    <p>MiniStore started with a simple goal: to make high-end technology accessible to everyone. We believe that technology should be more than just a tool—it should be an experience that enhances your daily life.</p>
                </div>
                <div class="row g-4 mt-3">
                    <div class="col-6">
                        <h3 class="stat-number">10k+</h3>
                        <small class="stat-label">Happy Clients</small>
                    </div>
                    <div class="col-6">
                        <h3 class="stat-number">15+</h3>
                        <small class="stat-label">Store Locations</small>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="about-services-light">
    <div class="container">
        <div class="row g-5 text-center"> 
            <div class="col-lg-4">
                <div class="service-box-large">
                    <div class="icon-circle-teal mx-auto">
                        <i class="bi bi-truck"></i>
                    </div>
                    <span class="service-subtitle-large">Doorstep Service</span>
                    <h4 class="service-main-title-large">FAST DELIVERY</h4>
                    <p class="service-paragraph-large">Lightning-fast shipping within 24 hours across the city, handled with extreme care.</p>
                </div>
            </div>
            
            <div class="col-lg-4">
                <div class="service-box-large">
                    <div class="icon-circle-teal mx-auto">
                        <i class="bi bi-shield-check"></i>
                    </div>
                    <span class="service-subtitle-large">Certified Quality</span>
                    <h4 class="service-main-title-large">GENUINE PRODUCTS</h4>
                    <p class="service-paragraph-large">100% authentic Apple products sourced directly with official brand warranty.</p>
                </div>
            </div>
            
            <div class="col-lg-4">
                <div class="service-box-large">
                    <div class="icon-circle-teal mx-auto">
                        <i class="bi bi-arrow-repeat"></i>
                    </div>
                    <span class="service-subtitle-large">Customer First</span>
                    <h4 class="service-main-title-large">EASY RETURNS</h4>
                    <p class="service-paragraph-large">Not satisfied? We offer a hassle-free 7-day return policy on all accessories.</p>
                </div>
            </div>
        </div>
    </div>
</section>




        </>
    )
}

export default About;