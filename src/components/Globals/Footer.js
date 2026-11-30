import React from "react"

const Footer = () => {
  return (
    <footer className="footer py-3">
      <div className="container">
        <div className="row">
          <div className="col-10 mx-auto cold-md-6 text-yellow text-center text-capitalize">
            <h3>
              all rights reserved &copy;{new Date().getFullYear().toString()}
            </h3>
            <p className="mb-0 small" style={{ textTransform: "none" }}>
              Demo shop, a portfolio project by{" "}
              <a href="https://www.citronred.com/">Citron Red</a>. No real orders
              are taken.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
