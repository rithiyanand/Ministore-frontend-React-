import React from "react";
import "./Product.css"
import pr2 from "../assets/images/product-item2.jpg"
import pr3 from "../assets/images/product-item3.jpg"
import pr4 from "../assets/images/product-item4.jpg"
import pr6 from "../assets/images/product-item6.jpg"
import pr7 from "../assets/images/product-item7.jpg"
import pr8 from "../assets/images/product-item8.jpg"
import pr9 from "../assets/images/product-item9.jpg"
import img from "../assets/images/insta-item3.jpg"



const Product = () => {

    return(
        <>
         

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
                        <img src={img } alt="iPhone 13"/>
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
                        <img src={pr9} alt="Watch 4"/>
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


        </>
    )
}

export default Product;