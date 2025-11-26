export default function Footer (){
    return(
        <div>
             <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        
        <div className="row text-center text-md-start">
          
          {/* Company Info */}
          <div className="col-md-4 mb-3">
            <h5>My Website</h5>
            <p>
              Simple Next.js website footer.  
              You can add your own description here.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-white text-decoration-none">About</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
              <li><a href="/products" className="text-white text-decoration-none">Products</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-3">
            <h5>Contact</h5>
            <p>Email: info@example.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>

        </div>

        <hr className="border-light" />

        <p className="text-center mb-0">
          © {new Date().getFullYear()} My Website — All Rights Reserved.
        </p>

      </div>
    </footer>
        </div>
    )
}