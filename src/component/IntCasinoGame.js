import React, { useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const IntCasinoGame = () => {
  const { gameId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const gameLaunchUrl = params.get("url");

  // Optional fallback if state is missing (user visits directly)
  if (!gameLaunchUrl) {
    navigate("/"); // Redirect to home or show an error
    return null;
  }

  return (
    <div className="w-full relative mb-1 overflow-hidden">
      <div className="text-sm md:text-md flex justify-between bg-secondaryBackground text-white w-full py-2 px-2">
        <h3
          className="font-semibold text-start my-auto cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <span className="mr-2 align-middle">
            <i class="ri-arrow-left-double-line text-xl"></i>
          </span>
          Go Back
        </h3>
      </div>
      <div className="w-full h-dvh box-border overflow-scroll relative">
        <iframe
          src={gameLaunchUrl}
          className="w-full h-full absolute left-0 top-0 overflow-auto"
          loading="eager"
          scrolling="yes"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default IntCasinoGame;
