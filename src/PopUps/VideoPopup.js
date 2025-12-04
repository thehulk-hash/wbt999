import React, { useEffect, useState } from "react";
import { decodedTokenData } from "../helpers/auth";
import { useCookies } from "react-cookie";
import useWhiteListData from "../hook/useWhiteListData";
import { getSportTvUrl } from "../helpers/score";
import { useQuery } from "react-query";

const VideoPopup = ({
  showHeadingTab = true,
  showStreaming = false,
  eventId = null,
  sportId = null,
  beventId = null,
  streamingStatus = false,
}) => {
  const [showVideo, setShowVideo] = useState(showStreaming);
  const [channelId, setChannelId] = useState(null);
  const [cookies] = useCookies(["user"]);

  const { __type: userType } = cookies.token
    ? decodedTokenData(cookies) || {}
    : {};

  const {
    isLoading: isLoadingTvUrl,
    data: sportTvData,
    refetch,
  } = useQuery(
    ["sportTv", { cookies }],
    () => getSportTvUrl({ eventId, sportId, cookies }),
    {
      enabled: !!eventId && !!sportId,
      keepPreviousData: true,
    }
  );

  useEffect(() => {
    const getChannelId = async () => {
      if (!eventId) return;
      try {
        const response = await fetch(
          `https://scoreapi.365cric.com/api/match/getStream?Cno=${eventId}`
        );
        const data = await response.json();
        setChannelId(data?.result?.channelNo || null);
      } catch (error) {
        console.error("Error fetching channel ID:", error);
      }
    };

    getChannelId();

    return () => {
      setChannelId(null);
    };
  }, [eventId]);

  const { whiteListData } = useWhiteListData();

  const iframeSrc = whiteListData?.whiteListData
    ?.isDomainWhiteListedForSportVideos
    ? `https://e765432.diamondcricketid.com/tvd247.php?sportid=${sportId}&gmid=${eventId}`
    : `https://jeetkaadda.com/sport-video?channelId=${channelId}`;

  return (
    <>
      {showHeadingTab && ( 
        <div
          className="videoTvModal"
          // className="bg-secondaryBackground py-1 px-4 font-semibold mt-1 text-white cursor-pointer flex justify-between"
          onClick={() =>
            userType !== "DemoClient" ? setShowVideo(!showVideo) : null
          }
        >
          <span className="my-auto">Live Match</span>
          <i className="ri-tv-2-line text-lg">
            {" "}
            {streamingStatus == "true" || streamingStatus == true
              ? "Streaming Started"
              : "Not Available"}
          </i>
        </div>
      )}
      {showVideo && (
        <div className="relative pb-[56.25%] h-0 overflow-hidden bg-gray-100">
          {whiteListData?.whiteListData?.isDomainWhiteListedForSportVideos ? (
            <iframe
              src={iframeSrc}
              className="absolute top-0 left-0 w-full h-full"
              allow="autoplay; encrypted-media"
              scrolling="no"
              loading="eager"
              frameBorder="0"
              allowFullScreen
            />
          ) : (
            <div className="absolute left-0 top-0 w-full h-full bg-black flex items-center justify-center">
              <span className="text-white text-lg font-semibold">
                {"Streaming not available ( Payment Due )"}
              </span>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default VideoPopup;
