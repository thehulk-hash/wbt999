import React from "react";
import { Link, useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div
      id="notfound"
      className="bg-gradient-to-r from-primaryBackground from-10% to-primaryBackground90"
    >
      <div className="notfound">
        <div class="notfound-404">
          <h1>404</h1>
        </div>
        <h2>We are sorry, Please Click Below!</h2>
        <Link to="/" className="btn redgradient rounded-full hover:scale-105">
          <i class="ri-arrow-go-back-line mr-2"></i> Homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
