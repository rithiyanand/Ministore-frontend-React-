import React from "react";
import "./Cart.css";
import cart1 from "../assets/images/cart1.avif"
import cart2 from "../assets/images/cart2.avif"


const Cart = () => {
     
    return(

        <>
        <div class="cart-bg">

    <div class="bg-overlay"></div>

    <div class="container py-5 cart-content">
        <div class="d-flex justify-content-between align-items-end mb-5">
            <div>
                <a href="index.html" class="brand-logo-cart">MiniStore<span>.</span></a>
                <h1 class="text-white mt-3 fw-bold">SHOPPING BAG</h1>
            </div>
            <a href="index.html#products" class="text-white-50 text-decoration-none small fw-bold mb-2">
                <i class="bi bi-chevron-left"></i> CONTINUE SHOPPING
            </a>
        </div>

        <div class="row g-4">
            <div class="col-lg-8">
                
                <div class="glass-cart-item mb-3">
                    <div class="row align-items-center g-0">
                        <div class="col-md-3 p-3">
                            <div class="product-img-wrap">
                                <img src={cart1} alt="iPhone 14 Pro"/>
                            </div>
                        </div>
                        <div class="col-md-4 p-3">
                            <h5 class="text-white mb-1">IPHONE 14 PRO</h5>
                            <p class="text-white-50 small mb-0">Deep Purple | 256GB</p>
                            <p class="text-white-50 small">A16 Bionic Chip</p>
                        </div>
                        <div class="col-md-3 p-3 text-center">
                            <div class="qty-selector d-inline-flex align-items-center">
                                <button class="btn-qty">-</button>
                                <span class="mx-3 text-white">1</span>
                                <button class="btn-qty">+</button>
                            </div>
                        </div>
                        <div class="col-md-2 p-3 text-end">
                            <span class="d-block text-white fw-bold mb-2">$1,099.00</span>
                            <button class="btn-remove"><i class="bi bi-x-lg"></i></button>
                        </div>
                    </div>
                </div>

                <div class="glass-cart-item mb-3">
                    <div class="row align-items-center g-0">
                        <div class="col-md-3 p-3">
                            <div class="product-img-wrap">
                                <img src={cart2} alt="Smartwatch"/>
                            </div>
                        </div>
                        <div class="col-md-4 p-3">
                            <h5 class="text-white mb-1">APPLE WATCH SERIES 8</h5>
                            <p class="text-white-50 small mb-0">Midnight Aluminum Case</p>
                            <p class="text-white-50 small">45mm | GPS</p>
                        </div>
                        <div class="col-md-3 p-3 text-center">
                            <div class="qty-selector d-inline-flex align-items-center">
                                <button class="btn-qty">-</button>
                                <span class="mx-3 text-white">1</span>
                                <button class="btn-qty">+</button>
                            </div>
                        </div>
                        <div class="col-md-2 p-3 text-end">
                            <span class="d-block text-white fw-bold mb-2">$429.00</span>
                            <button class="btn-remove"><i class="bi bi-x-lg"></i></button>
                        </div>
                    </div>
                </div>

            </div>

            <div class="col-lg-4">
                <div class="glass-summary p-4">
                    <h4 class="text-white fw-bold mb-4">ORDER SUMMARY</h4>
                    
                    <div class="d-flex justify-content-between text-white-50 mb-2">
                        <span>Subtotal</span>
                        <span>$1,528.00</span>
                    </div>
                    <div class="d-flex justify-content-between text-white-50 mb-2">
                        <span>Shipping</span>
                        <span class="text-success fw-bold">FREE</span>
                    </div>
                    <div class="d-flex justify-content-between text-white-50 mb-3">
                        <span>Estimated Tax</span>
                        <span>$122.24</span>
                    </div>
                    
                    <hr class="border-white-50"/>
                    
                    <div class="d-flex justify-content-between text-white mb-4">
                        <span class="fs-5 fw-bold">TOTAL</span>
                        <span class="fs-4 fw-bold text-teal">$1,650.24</span>
                    </div>

                    <button class="btn btn-checkout-premium w-100 py-3">
                        CHECKOUT NOW <i class="bi bi-arrow-right ms-2"></i>
                    </button>

                    <div class="mt-4 text-center">
                        <i class="bi bi-shield-check text-teal me-2"></i>
                        <span class="text-white-50 small">Secure SSL Checkout</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

</div>
        </>
    )
}
export default Cart;