import React from "react";
import "./Signin.css";




const Signin = () => {
  return (
    <>
    <div className="signup-hero-bg">
      <div className="bg-overlay"></div>

      <div className="container signup-content">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7 col-sm-10">
            
            <div className="glass-signup-card">
              <div className="text-center mb-4">
                <h2 className="brand-logo-signup">
                  MiniStore<span>.</span>
                </h2>
                <p className="subtitle-text text-white-50">
                  Experience Premium Technology
                </p>
              </div>

              <form>
                <div className="mb-3">
                  <label className="field-label">FULL NAME</label>
                  <input
                    type="text"
                    className="form-control glass-input"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="field-label">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    className="form-control glass-input"
                    placeholder="email@example.com"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="field-label">PASSWORD</label>
                  <input
                    type="password"
                    className="form-control glass-input"
                    placeholder="••••••••"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-teal-action w-100 py-3"
                >
                  CREATE ACCOUNT
                </button>
              </form>

              <div className="text-center mt-4">
                <p className="login-link-text text-white-50">
                  Already a member?{" "}
                  <a href="#" className="text-white fw-bold">
                    Login
                  </a>
                </p>
              </div>
            </div>

            <div className="text-center mt-4">
              <a href="/" className="back-home text-white-50">
                ← Return to Store
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
    </>
  );
};


export default Signin;