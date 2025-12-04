import React, { useEffect, useState } from "react";
import Aside from "../component/Aside";
import { Outlet, useLocation } from "react-router-dom";
import WhatsAppChatBot from "../whatsapp/whastappChatBot";
import useWhiteListData from "../hook/useWhiteListData";

const Home = () => {
  // Custom hook for white list data
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  return (
    <div className="md:flex ">
      {/* <div className="hidden md:block">
        <Aside />
      </div> */}

      <div
        className={`${
          whiteListData?.whiteListData?.websiteAccessSettings?.whatsappNumber
            ? "block"
            : "hidden"
        }`}
      >
        {/* <WhatsAppChatBot
          key="whatsapp-bot"
          socialContacts={
            whiteListData?.whiteListData?.websiteAccessSettings
              ?.whatsappNumberData
          }
        /> */}
      </div>
      <Outlet />
    </div>
  );
};

export default Home;
