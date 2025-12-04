import React, { useEffect } from "react";
import useWhiteListData from "../hook/useWhiteListData";

// GoogleAnalytics Component that accepts dynamic `trackingId`
const GoogleAnalytics = () => {
  // Custom hook for white list data
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  useEffect(() => {
    // Exit early if trackingId is not provided
    if (
      !whiteListData?.whiteListData?.websiteAccessSettings
        ?.googleAnalyticsTrackingId
    ) {
      console.warn("Google Analytics tracking ID is missing!");
      return;
    }

    // Check if the script is already loaded to prevent duplicates
    if (
      document.querySelector(
        `script[src="https://www.googletagmanager.com/gtag/js?id=${whiteListData?.whiteListData?.websiteAccessSettings?.googleAnalyticsTrackingId}"]`
      )
    ) {
      return; // Script is already loaded
    }

    // Load the Google Analytics script dynamically
    const script1 = document.createElement("script");
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${whiteListData?.whiteListData?.websiteAccessSettings?.googleAnalyticsTrackingId}`;
    script1.async = true;
    document.head.appendChild(script1);

    const script2 = document.createElement("script");
    script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${whiteListData?.whiteListData?.websiteAccessSettings?.googleAnalyticsTrackingId}');
    `;
    document.head.appendChild(script2);

    return () => {
      // Cleanup the script if the component unmounts
      document.head.removeChild(script1);
      document.head.removeChild(script2);
    };
  }, [
    whiteListData?.whiteListData?.websiteAccessSettings
      ?.googleAnalyticsTrackingId,
  ]); // Re-run effect when `trackingId` changes

  return null; // This component doesn't render anything
};

export default GoogleAnalytics;
