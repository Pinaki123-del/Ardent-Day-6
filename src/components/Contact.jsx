//Contact.jsx
import React from 'react'
import  'bootstrap/dist/js/bootstrap.bundle.min.js'

// const Contact = () => {
//   return (
//     <div>Contact</div>
//   )
// }

// export default Contact
// Contact.jsx

const Contact = () => {
  return (
    <div className="container-fluid bg-primary bg-gradient min-vh-100 d-flex justify-content-center align-items-center">
      
      <div className="card shadow-lg p-4 rounded-4" style={{ width: "100%", maxWidth: "600px" }}>
        
        <h1 className="text-center text-danger mb-3">Contact Us</h1>
        
        <p className="text-center text-muted mb-4">
          We'd love to hear from you! Fill out the form below.
        </p>

        <form>
          <div className="mb-3">
            <label className="form-label fw-bold">Full Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Email address</label>
            <input type="email" className="form-control" placeholder="Enter your email" />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Message</label>
            <textarea className="form-control" rows="4" placeholder="Write your message"></textarea>
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-success btn-lg">
              Send Message
            </button>
          </div>
        </form>

        <hr />

        <div className="text-center mt-3">
          <p className="mb-1">📍 Kolkata, India</p>
          <p className="mb-1">📧 pinakiabcd@gmail.com</p>
          <p>📞 +91 8777299011</p>
        </div>

      </div>
    </div>
  )
}

export default Contact