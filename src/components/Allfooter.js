import React from "react";
import  "./Footer.css"


const AllFooter = () => {

    return (
        
        <>
        <footer class="main-footer py-5">
    <div class="container">
        <div class="row g-4">
            <div class="col-lg-4 col-md-6">
                <h4 class="footer-logo mb-4">MiniStore<span>.</span></h4>
                <p class="footer-text">Providing the latest and greatest in technology. From the newest iPhones to the most advanced watches, we bring innovation to your doorstep.</p>
                <div class="footer-socials d-flex gap-3 mt-4">
                    <a href="#"><i class="bi bi-facebook"></i></a>
                    <a href="#"><i class="bi bi-instagram"></i></a>
                    <a href="#"><i class="bi bi-twitter-x"></i></a>
                    <a href="#"><i class="bi bi-youtube"></i></a>
                </div>
            </div>

            <div class="col-lg-2 col-md-3 offset-lg-1">
                <h6 class="footer-heading mb-4">Quick Links</h6>
                <ul class="list-unstyled footer-links">
                    <li><a href="#">Home</a></li>
                    <li><a href="#mobile-products">Mobile Products</a></li>
                    <li><a href="#watch-products">Watches</a></li>
                    <li><a href="#">Shop</a></li>
                    <li><a href="#">Contact Us</a></li>
                </ul>
            </div>

            <div class="col-lg-4 col-md-6 offset-lg-1">
                <h6 class="footer-heading mb-4">Subscribe to our Newsletter</h6>
                <p class="footer-text mb-3">Get the latest updates on new arrivals and exclusive offers.</p>
                <form class="newsletter-form">
                    <div class="input-group">
                        <input type="email" class="form-control" placeholder="Your Email Address" required/>
                        <button class="btn btn-dark" type="submit">Subscribe</button>
                    </div>
                </form>
            </div>
        </div>

        <hr class="footer-divider mt-5 mb-4"/>
        <div class="row align-items-center">
            <div class="col-md-6 text-center text-md-start">
                <p class="copyright-text mb-0">© 2026 MiniStore. All rights reserved.</p>
            </div>
            <div class="col-md-6 text-center text-md-end">
                <p class="copyright-text mb-0">Design by <span class="text-dark fw-bold">Rithiyanand</span></p>
            </div>
        </div>
    </div>
</footer>
        
        </>

    );
};

export default  AllFooter;