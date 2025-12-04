import React from "react";
import { useLocation } from "react-router-dom";

const SportVideo = () => {
  const location = useLocation();

  // Extract query parameter from the URL using URLSearchParams
  const params = new URLSearchParams(location.search);
  const channelId = params.get("channelId");

  return (
    <div className="bg-gray-100 text-black flex justify-between h-auto overflow-hidden relative pb-[56.25%] box-border">
      <iframe
        src={`https://video.proexch.in/tv/static?chid=${channelId}`}
        className="absolute left-0 top-0 bottom-0"
        height="100%"
        width="100%"
        scrolling="no"
        loading="eager"
      />
    </div>
  );
};

export default SportVideo;
