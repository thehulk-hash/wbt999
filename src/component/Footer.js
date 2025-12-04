import React, { useEffect, useState } from "react";
import { useQuery } from "react-query";
import { getWhiteListData } from "../helpers/auth";

const Footer = () => {
  const [fullUrl, setFullUrl] = useState("");

  // Dynamically select the URL based on the environment
  const baseUrl =
    import.meta.env.MODE === "development"
      ? import.meta.env.VITE_DEVELOPMENT_MODE_URL
      : fullUrl;

  const getCurrentUrl = () => {
    try {
      setFullUrl(window.location.href); // No need for async here
    } catch (error) {
      console.error("Error capturing URL:", error);
    }
  };

  useEffect(() => {
    getCurrentUrl();
  }, []);

  const { data: whiteListData } = useQuery(
    ["whiteListData", baseUrl],
    () => getWhiteListData(baseUrl),
    {
      enabled: !!baseUrl, // Only fetch when fullUrl is truthy
    }
  );
  return (
    <div className="w-full min-w-[350px]">
      <div className="w-full flex flex-col md:flex-row items-center text-white text-lg md:justify-between bg-primaryBackground px-4 md:py-2 py-4 ">
        <div className="flex gap-4 w-full justify-between md:justify-start">
          <h3 className="whitespace-nowrap font-semibold underline text-center">Terms and Conditions</h3>
          <h3 className="whitespace-nowrap font-semibold underline text-center">Responsible Gaming</h3>
        </div>
        <div className="text-xl font-bold my-4">24X7 Support</div>
        <div className="w-10 h-10 bg-white rounded-full flex justify-center items-center">
          <i class="text-secondaryBackground fa-solid fa-message"></i>
        </div>
      </div>

      <div className="p-4">
        <div className="w-full flex flex-col md:flex-row justify-evenly items-center">
          <div className="flex items-center gap-4 w-full">
            <img
              src="https://wver.sprintstaticdata.com/v3/static/front/img/ssl.png"
              alt="footer-logo"
              className="max-w-[100px] max-h-[50px]"
            />
            <div>
              <span className="h-4 text-sm font-bold block m-auto">
                100% SAFE
              </span>
              <span className="w-full text-xs md:text-sm">
                Protected connection and encrypted data.
              </span>
            </div>
          </div>

          <div className="flex gap-4 my-4">
            <img
              src="https://dasset.assetservicio.com/v47/static/front/img/18plus.png"
              alt="18+ logo"
              className="max-w-[100px] max-h-[30px]"
            />
            <img
              src="https://dasset.assetservicio.com/v47/static/front/img/gamecare.png"
              alt="gamecare logo"
              className="max-w-[100px] max-h-[30px]"
            />
            <img
              src="https://dasset.assetservicio.com/v47/static/front/img/gt.png"
              alt="gt logo"
              className="max-w-[100px] max-h-[30px]"
            />
          </div>
        </div>

        <p className="text-center text-xs md:text-sm">
          © Copyright 2024. All Rights Reserved. Powered by{" "}
          {whiteListData?.success
            ? whiteListData?.whiteListData?.CommonName || ""
            : null}
          .
        </p>
      </div>
    </div>
  );
};

export default Footer;
