import React, { Suspense, useEffect, useState } from "react";
import "./App.css";
import { Outlet } from "react-router-dom";
import HeaderSection from "./pages/HeaderSection";
import Footer from "./component/Footer";
import SportTab from "./component/SportTab";
import "react-datepicker/dist/react-datepicker.css";
import useWhiteListData from "./hook/useWhiteListData";
import GoogleAnalytics from "./pages/GoogleAnalytics";
import WebsiteAnalytics from "./pages/WebsiteAnalytics";

function App() {
  // Custom hook for white list data
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  useEffect(() => {
    if (whiteListData) {
      // Change favicon
      const favicon = document.querySelector("link[rel='icon']");
      if (favicon && whiteListData?.whiteListData?.Logo) {
        favicon.href = `https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
          import.meta.env.VITE_AWS_REGION
        }.amazonaws.com/${whiteListData?.whiteListData?.Logo}`;
        // favicon.href = `${import.meta.env.VITE_SERVER_URL}/${
        //   whiteListData?.whiteListData?.Logo
        // }`;
      }

      // Change the title dynamically
      if (whiteListData?.whiteListData?.CommonName) {
        document.title = whiteListData.whiteListData.CommonName;
      }
    }
  }, [whiteListData]);

  // Common fallback loader for Suspense
  const FallbackLoader = () => (
    <div className="w-full h-full flex justify-center items-center my-4">
      <img
        src={`https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
          import.meta.env.VITE_AWS_REGION
        }.amazonaws.com/${whiteListData?.whiteListData?.Logo}`}
        className="w-40 h-40 animate-bounce"
        alt="Loading..."
      />
    </div>
  );

  return (
    <>
      <WebsiteAnalytics /> 
      <GoogleAnalytics /> 
      <HeaderSection />
      <Suspense fallback={<FallbackLoader />}>
        <main className="min-h-[calc(100vh-84px)]   min-w-[350px] overflow-x-hidden overflow-y-hidden md:min-h-[calc(100vh-308px)]">
          <Outlet />
        </main>
      </Suspense>
      {/* <Footer /> */}
    </>
  );
}

export default App;
