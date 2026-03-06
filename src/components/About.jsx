//Aboiut.jsx
import React from 'react'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// const About = () => {
//   return (
//     <div>About</div>
//   )
// }

// export default About


// About.jsx

const About = () => {
  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4">
        <h1 className="text-center text-primary mb-4">About Us</h1>
        
        <p className="lead text-center">
          Welcome to our website! We are passionate about building 
          modern and responsive web applications.
        </p>

        <hr />

        <h4 className="mt-4">Our Mission</h4>
        <p>
          Our mission is to create user-friendly, fast, and scalable 
          applications using modern technologies like React and Node.js.
        </p>

        <h4 className="mt-4">Why Choose Us?</h4>
        <ul>
          <li>✔ Modern UI Design</li>
          <li>✔ Responsive Layout</li>
          <li>✔ Clean and Efficient Code</li>
          <li>✔ Continuous Learning & Improvement</li>
        </ul>

        <div className="text-center mt-4">
          <button className="btn btn-success px-4">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}

export default About