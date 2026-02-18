import React from "react";
import "./Contact.css"


const Contact = ()  => {

    return(
        <>
        <body>
    <section id="contact" class="contact-section-bg d-flex align-items-center">
        <div class="container py-5">
            <div class="row mb-5 text-center">
                <div class="col-12">
                    <h2 class="contact-main-title">GET IN TOUCH</h2>
                    <p class="contact-sub-text">Have a question? We'd love to hear from you.</p>
                </div>
            </div>
            
            <div class="row g-5 align-items-stretch">
                <div class="col-lg-5">
                    <div class="contact-glass-card h-100 p-4 rounded-4">
                        <div class="d-flex align-items-center mb-4 mt-2">
                            <div class="contact-icon-bg me-3"><i class="bi bi-geo-alt"></i></div>
                            <div>
                                <h6 class="mb-0 fw-bold text-white">Location</h6>
                                <p class="mb-0 text-light-gray">123 Tech Avenue, Coimbatore, India</p>
                            </div>
                        </div>

                        <div class="d-flex align-items-center mb-4">
                            <div class="contact-icon-bg me-3"><i class="bi bi-envelope"></i></div>
                            <div>
                                <h6 class="mb-0 fw-bold text-white">Email Us</h6>
                                <p class="mb-0 text-light-gray">support@ministore.com</p>
                            </div>
                        </div>

                        <div class="d-flex align-items-center mb-2">
                            <div class="contact-icon-bg me-3"><i class="bi bi-telephone"></i></div>
                            <div>
                                <h6 class="mb-0 fw-bold text-white">Call Us</h6>
                                <p class="mb-0 text-light-gray">+91 9629123005</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-7">
                    <form class="contact-form-wrapper">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <input type="text" class="form-control glass-input" placeholder="Your Name"/>
                            </div>
                            <div class="col-md-6">
                                <input type="email" class="form-control glass-input" placeholder="Your Email"/>
                            </div>
                            <div class="col-12">
                                <textarea class="form-control glass-input" rows="5" placeholder="How can we help?"></textarea>
                            </div>
                            <div class="col-12">
                                <button type="submit" class="btn btn-teal-contact w-100 mt-2">SEND MESSAGE</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </section>

</body>
        </>
    )
}

export default Contact;