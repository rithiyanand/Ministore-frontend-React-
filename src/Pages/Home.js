import React from "react";
import "./Home.css";
import itm3 from "../assets/images/insta-item3.jpg"
import img from "../assets/images/image.png"
import pr2 from "../assets/images/product-item2.jpg"
import pr3 from "../assets/images/product-item3.jpg"
import pr4 from "../assets/images/product-item4.jpg"
import pr6 from "../assets/images/product-item6.jpg"
import pr7 from "../assets/images/product-item7.jpg"
import pr8 from "../assets/images/product-item8.jpg"


const Home = ()  =>  {

    return (
        <>
        <div id="homeHeroCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-pause="false">
    <div class="carousel-indicators">
        <button type="button" data-bs-target="#homeHeroCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#homeHeroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
    </div>

    <div class="carousel-inner">
        <div class="carousel-item active" data-bs-interval="4000">
            <div class="home-carousel-wrapper">
                <div class="container">
                    <div class="row align-items-center">
                        <div class="col-lg-6 carousel-left-text">
                            <span class="top-label">New Arrival</span>
                            <h1>Technology <br/><span>Hack You Won't Get</span></h1>
                            <p>Experience the next generation of performance with the newest iPhone series. Sleek, powerful, and ready for you.</p>
                            <a href="#mobile-products" class="btn-shop-anim">Shop Product</a>
                        </div>
                        <div class="col-lg-6 carousel-right-img text-center">
                            <img src={itm3} class="img-fluid main-hero-img" alt="iPhone"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="carousel-item" data-bs-interval="4000">
            <div class="home-carousel-wrapper">
                <div class="container">
                    <div class="row align-items-center">
                        <div class="col-lg-6 carousel-left-text">
                            <span class="top-label">Limited Edition</span>
                            <h1>Timeless <br/><span>In Every Second</span></h1>
                            <p>Stay connected and monitor your health with the most advanced iWatch collection we've ever released.</p>
                            <a href="#watch-products" class="btn-shop-anim">Shop Product</a>
                        </div>
                        <div class="col-lg-6 carousel-right-img text-center">
                            <img src={img} class="img-fluid main-hero-img" alt="iWatch"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>



<section id="products" class="product-section py-5">
    <div class="container">

        <div class="row align-items-center mb-4">
            <div class="col-6"><h2 class="section-title">MOBILE </h2></div>
            <div class="col-6 text-end"><a href="#" class="go-to-shop">GO TO SHOP</a></div>
        </div>
        <div class="row g-4 mb-5">
            <div class="col-md-3 col-6">
                <div class="product-card">
                    <div class="image-holder">
                        <img src={pr2} alt="iPhone 10"/>
                        <div class="cart-overlay"><a href="#">ADD TO CART <i class="bi bi-cart3"></i></a></div>
                    </div>
                    <div class="product-detail d-flex justify-content-between mt-3">
                        <h3 class="product-name">IPHONE 8</h3>
                        <span class="product-price">$980</span>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6">
                <div class="product-card">
                    <div class="image-holder">
                        <img src={pr3} alt="iPhone 11"/>
                        <div class="cart-overlay"><a href="#">ADD TO CART <i class="bi bi-cart3"></i></a></div>
                    </div>
                    <div class="product-detail d-flex justify-content-between mt-3">
                        <h3 class="product-name">IPHONE 11</h3>
                        <span class="product-price">$1100</span>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6">
                <div class="product-card">
                    <div class="image-holder">
                        <img src={pr4} alt="iPhone 8"/>
                        <div class="cart-overlay"><a href="#">ADD TO CART <i class="bi bi-cart3"></i></a></div>
                    </div>
                    <div class="product-detail d-flex justify-content-between mt-3">
                        <h3 class="product-name">IPHONE 14Pro</h3>
                        <span class="product-price">$780</span>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6">
                <div class="product-card">
                    <div class="image-holder">
                        <img src={itm3} alt="iPhone 13"/>
                        <div class="cart-overlay"><a href="#">ADD TO CART <i class="bi bi-cart3"></i></a></div>
                    </div>
                    <div class="product-detail d-flex justify-content-between mt-3">
                        <h3 class="product-name">IPHONE 13</h3>
                        <span class="product-price">$1500</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="row align-items-center mb-4 pt-4">
            <div class="col-6"><h2 class="section-title">WATCHES</h2></div>
            <div class="col-6 text-end"><a href="#" class="go-to-shop">GO TO SHOP</a></div>
        </div>
        <div class="row g-4 mb-5">
            <div class="col-md-3 col-6">
                <div class="product-card">
                    <div class="image-holder">
                        <img src={pr6} alt="Watch 1"/>
                        <div class="cart-overlay"><a href="#">ADD TO CART <i class="bi bi-cart3"></i></a></div>
                    </div>
                    <div class="product-detail d-flex justify-content-between mt-3">
                        <h3 class="product-name">IWATCH SERIES 9</h3>
                        <span class="product-price">$399</span>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6">
                <div class="product-card">
                    <div class="image-holder">
                        <img src={pr7} alt="Watch 2"/>
                        <div class="cart-overlay"><a href="#">ADD TO CART <i class="bi bi-cart3"></i></a></div>
                    </div>
                    <div class="product-detail d-flex justify-content-between mt-3">
                        <h3 class="product-name">IWATCH ULTRA</h3>
                        <span class="product-price">$799</span>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6">
                <div class="product-card">
                    <div class="image-holder">
                        <img src={pr8} alt="Watch 3"/>
                        <div class="cart-overlay"><a href="#">ADD TO CART <i class="bi bi-cart3"></i></a></div>
                    </div>
                    <div class="product-detail d-flex justify-content-between mt-3">
                        <h3 class="product-name">IWATCH SE</h3>
                        <span class="product-price">$249</span>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6">
                <div class="product-card">
                    <div class="image-holder">
                        <img src={img} alt="Watch 4"/>
                        <div class="cart-overlay"><a href="#">ADD TO CART <i class="bi bi-cart3"></i></a></div>
                    </div>
                    <div class="product-detail d-flex justify-content-between mt-3">
                        <h3 class="product-name">IWATCH CLASSIC</h3>
                        <span class="product-price">$349</span>
                    </div>
                </div>
            </div>
        </div>

    </div>
</section>




<section id="contact" class="contact-section-bg">
    <div class="contact-overlay-layer py-5">
        <div class="container py-5">
            <div class="row mb-5 text-center">
                <div class="col-12">
                    <h2 class="section-title text-white">GET IN TOUCH</h2>
                    <p class="text-white-50">Have a question? We'd love to hear from you.</p>
                </div>
            </div>
            
            <div class="row g-5">
                <div class="col-lg-5">
                    <div class="contact-glass-card p-4 rounded-4">
                        
                        <div class="d-flex align-items-center mb-4">
                            <div class="contact-icon-bg me-3"><i class="bi bi-geo-alt"></i></div>
                            <div>
                                <h6 class="mb-0 fw-bold text-white">Location</h6>
                                <p class="mb-0 text-white-50 small">123 Tech Avenue, Coimbatore, India</p>
                            </div>
                        </div>

                        <div class="d-flex align-items-center mb-4">
                            <div class="contact-icon-bg me-3"><i class="bi bi-envelope"></i></div>
                            <div>
                                <h6 class="mb-0 fw-bold text-white">Email Us</h6>
                                <p class="mb-0 text-white-50 small">support@ministore.com</p>
                            </div>
                        </div>

                        <div class="d-flex align-items-center">
                            <div class="contact-icon-bg me-3"><i class="bi bi-telephone"></i></div>
                            <div>
                                <h6 class="mb-0 fw-bold text-white">Call Us</h6>
                                <p class="mb-0 text-white-50 small">+91 9629123005</p>
                            </div>
                        </div>

                    </div>
                </div>

                <div class="col-lg-7">
                    <form class="contact-form-dark">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <input type="text" class="form-control glass-input" placeholder="Your Name"/>
                            </div>
                            <div class="col-md-6">
                                <input type="email" class="form-control glass-input" placeholder="Your Email"/>
                            </div>
                            <div class="col-12">
                                <textarea class="form-control glass-input" rows="4" placeholder="How can we help?"></textarea>
                            </div>
                            <div class="col-12">
                                <button type="submit" class="btn btn-teal-contact w-100">Send Message</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</section>
        </>
    )
}

export default Home;