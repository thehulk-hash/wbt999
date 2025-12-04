import React, { useEffect } from "react";
import useWhiteListData from "../hook/useWhiteListData";

// GoogleAnalytics Component that accepts dynamic `trackingId`
const WebsiteAnalytics = () => {
  // Custom hook for white list data
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  useEffect(() => {
    const websiteTitle = whiteListData?.whiteListData?.websiteTitle;
    const metaTags = whiteListData?.whiteListData?.websiteMetaTags; // Expecting an array of meta tag objects

    // Update document title
    if (websiteTitle) {
      document.title = websiteTitle;
    }

    // Function to remove existing dynamic meta tags to avoid duplication
    const removeOldMetaTags = () => {
      document
        .querySelectorAll("meta[data-dynamic-meta]")
        .forEach((meta) => meta.remove());
    };

    // Remove old dynamic meta tags
    removeOldMetaTags();

    // Add new meta tags
    if (Array.isArray(metaTags)) {
      metaTags.forEach(({ name, content, property }) => {
        if ((name || property) && content) {
          const metaTag = document.createElement("meta");
          if (name) {
            metaTag.name = name;
          }
          if (property) {
            metaTag.setAttribute("property", property);
          }
          metaTag.content = content;
          metaTag.setAttribute("data-dynamic-meta", "true"); // Mark for easy removal
          document.head.appendChild(metaTag);
        }
      });
    }
  }, [
    whiteListData?.whiteListData?.websiteTitle,
    whiteListData?.whiteListData?.websiteMetaTags,
  ]);

  return null; // This component doesn't render anything
};

export default WebsiteAnalytics;
