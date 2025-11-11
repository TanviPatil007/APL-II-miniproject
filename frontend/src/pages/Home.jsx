import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './HomePage.css';

const Home = () => {
  return (
    <div
      className="hero-section"
      style={{
        background: "url('/images/College1.avif') no-repeat center center/cover",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        position: "relative",
      }}
    >
      <div className="overlay"></div>

      <div className="content text-center">
        <h2 className="display-4 fw-bold">Welcome to Campus Connect</h2>
        <p className="lead">
          Campus Connect is a digital platform for students to connect, share, and explore academic opportunities within our campus community.
        </p>

        {/* <div className="buttons mt-4">
          <a href="./register" className="btn btn-dark btn-lg me-3">Register</a>
          <a href="./login" className="btn btn-success btn-lg">Login</a>
        </div> */}
      </div>
    </div>
  );
};

export default Home;


