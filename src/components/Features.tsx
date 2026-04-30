"use client";

import React from "react";

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="features__title-wrapper">
          <h3 className="h3">
            Industries We Serve <br />
            <span style={{ color: "#d7e866" }}>
              Tailored IT & Cybersecurity Solutions
            </span>
          </h3>
          <p className="p1">
            We support diverse industries with tailored IT and cybersecurity
            solutions that address regulatory frameworks, operational demands,
            and digital transformation goals.
          </p>
        </div>
        <div className="features__grid">
          <div className="features__grid-content">
            <h5 className="h5">
              Government & <br /> Public Sector
            </h5>
            <p className="p2">
              Supporting government entities with secure infrastructure and
              compliant digital ecosystems since 2018.
            </p>

            <img
              width="384"
              height="404"
              loading="lazy"
              className="features__grid-img--mobile"
              src="/images/govt_public_sector_industry_new_1777473095832.png"
              alt="Government & Public Sector"
            />
            <img
              width="796"
              height="480"
              loading="lazy"
              className="features__grid-img--desktop"
              src="/images/govt_public_sector_industry_new_1777473095832.png"
              alt="Government & Public Sector"
            />
          </div>

          <div className="features__grid-content">
            <h5 className="h5">Banking & Finance</h5>
            <p className="p2">
              Resilient cybersecurity frameworks and data intelligence for the
              financial sector.
            </p>

            <img
              width="484"
              height="216"
              src="/images/banking_finance_industry_new_1777473114043.png"
              loading="lazy"
              alt="Banking & Finance"
            />
          </div>

          <div className="features__grid-content">
            <h5 className="h5">Corporate Enterprises</h5>
            <p className="p2">
              Scalable IT solutions for MNCs to operate smarter, safer, and more
              efficiently.
            </p>
            <img
              width="484"
              height="216"
              src="/images/corporate_enterprises_industry_1777472956655.png"
              loading="lazy"
              alt="Corporate Enterprises"
            />
          </div>

          <div className="features__grid-content">
            <h5 className="h5">Retail & eCommerce</h5>
            <p className="p2">
              Digital workplace solutions and high-performance hardware for
              modern retail environments.
            </p>
            <img
              width="384"
              height="404"
              loading="lazy"
              className="features__grid-img--mobile"
              src="/images/retail_ecommerce_industry_new_1777472979277.png"
              alt="Retail & eCommerce"
            />
            <img
              width="796"
              height="480"
              loading="lazy"
              className="features__grid-img--desktop"
              src="/images/retail_ecommerce_industry_new_1777472979277.png"
              alt="Retail & eCommerce"
            />
          </div>

          <div className="features__grid-content">
            <h5 className="h5">Healthcare & Education</h5>
            <p className="p2">
              Secure, agile, and future-ready technology experiences for clinics
              and learning institutions.
            </p>
            <img
              width="384"
              height="404"
              loading="lazy"
              className="features__grid-img--mobile"
              src="/images/healthcare_education_industry_1777472995743.png"
              alt="Healthcare & Education"
            />
            <img
              width="796"
              height="480"
              loading="lazy"
              className="features__grid-img--desktop"
              src="/images/healthcare_education_industry_1777472995743.png"
              alt="Healthcare & Education"
            />
          </div>

          <div className="features__grid-content">
            <h5 className="h5">Food Technology</h5>
            <p className="p2">
              Transitioning to intelligent, automated ecosystems for seamless
              food service operations.
            </p>
            <img
              width="384"
              height="404"
              loading="lazy"
              className="features__grid-img--mobile"
              src="/images/ai_automation_card_1777468723019.png"
              alt="Food Technology"
            />
            <img
              width="796"
              height="480"
              loading="lazy"
              className="features__grid-img--desktop"
              src="/images/ai_automation_card_1777468723019.png"
              alt="Food Technology"
            />
          </div>

          <div className="features__grid-content">
            <h5 className="h5">Shipping & Logistics</h5>
            <p className="p2">
              Infrastructure and cloud services designed for high-performance
              logistics and global trade.
            </p>
            <img
              width="384"
              height="404"
              loading="lazy"
              className="features__grid-img--mobile"
              src="/images/cloud_infrastructure_card_1777468707406.png"
              alt="Shipping & Logistics"
            />
            <img
              width="796"
              height="480"
              loading="lazy"
              className="features__grid-img--desktop"
              src="/images/cloud_infrastructure_card_1777468707406.png"
              alt="Shipping & Logistics"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
