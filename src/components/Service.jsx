//Service.jsx
import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
// const Service = () => {
//   return (
//     <div>Service</div>
//   )
// }

// export default Service
// Services.jsx

const Services = () => {
  return (
    <div className="container-fluid bg-dark bg-gradient min-vh-100 py-5">
      
      <div className="container">
        <h1 className="text-center text-warning mb-5">
          Our Services
        </h1>

        <div className="row g-4">

          {/* Service 1 */}
          <div className="col-md-4">
            <div className="card h-100 shadow-lg border-0">
              <div className="card-body text-center">
                <h4 className="card-title text-primary">
                  Web Development
                </h4>
                <p className="card-text">
                  We build modern, responsive and scalable websites 
                  using the latest technologies.
                </p>
                <button className="btn btn-outline-primary">
                  Learn More
                </button>
              </div>
            </div>
          </div>

          {/* Service 2 */}
          <div className="col-md-4">
            <div className="card h-100 shadow-lg border-0">
              <div className="card-body text-center">
                <h4 className="card-title text-success">
                  App Development
                </h4>
                <p className="card-text">
                  High-performance mobile applications with smooth 
                  UI and great user experience.
                </p>
                <button className="btn btn-outline-success">
                  Learn More
                </button>
              </div>
            </div>
          </div>

          {/* Service 3 */}
          <div className="col-md-4">
            <div className="card h-100 shadow-lg border-0">
              <div className="card-body text-center">
                <h4 className="card-title text-danger">
                  UI/UX Design
                </h4>
                <p className="card-text">
                  Creative and attractive designs that improve 
                  user interaction and satisfaction.
                </p>
                <button className="btn btn-outline-danger">
                  Learn More
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Services