"use client";

import Link from "next/link";
import "../styles/about.css";
import { FaTools, FaPaintRoller, FaBuilding } from "react-icons/fa";

export default function AboutUs() {
  return (
    <div className="about-hero">
      <div className="about-overlay">
        <div className="container">
          <div className="row align-items-center min-vh-100">

            <div className="col-md-6 text-light">
              <div className="about-left">
                <span className="about-line"></span>
                <h1 className="about-title">
                  About Our <br /> E-Commerce Company
                </h1>

                <p className="about-desc">
                  We are a modern online shopping platform providing quality
                  products at affordable prices. Our goal is to deliver trust,
                  speed, and customer satisfaction through technology.
                </p>

                <Link href="/products" className="btn about-btn">
                  VIEW OUR PRODUCTS
                </Link>
              </div>
            </div>

            <div className="col-md-6">
              <h4 className="what-title">What We Do</h4>

              <div className="what-box">
                <FaBuilding className="what-icon" />
                <div>
                  <h6>Quality Products</h6>
                  <p>
                    We provide high-quality and trusted products from verified sellers.
                  </p>
                </div>
              </div>

              <div className="what-box">
                <FaTools className="what-icon" />
                <div>
                  <h6>Fast Delivery</h6>
                  <p>
                    Quick and reliable delivery with real-time order tracking.
                  </p>
                </div>
              </div>

              <div className="what-box">
                <FaPaintRoller className="what-icon" />
                <div>
                  <h6>Customer Support</h6>
                  <p>
                    24/7 customer support ensuring smooth shopping experience.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
