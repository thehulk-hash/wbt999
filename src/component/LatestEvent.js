import React from "react";
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom";
import { getodaysMatchesList } from "../helpers/sportslist";
import { decodedTokenData, signout } from "../helpers/auth";
import { useQuery } from "react-query";
import cricketBatIcon from "../assets/cricket-bat.png";
import SoccerBallIcon from "../assets/soccer-ball.png";
import TennisBallIcon from "../assets/tennis-ball.png";
import SkeletonLoader1 from "../loaders/SkeletonLoader1";

const LatestEvent = () => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const navigate = useNavigate();

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  const {
    isLoading,
    data: data1,
    refetch,
  } = useQuery(
    ["todaysMatchesList", { cookies }],
    () => getodaysMatchesList(cookies),
    { keepPreviousData: true }
  );

  if (
    data1?.error === "Token has expired" ||
    data1?.error === "Invalid token" ||
    data1?.error === "No User Found"
  ) {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  }

  return (
    <div className="flex gap-1 mb-1 overflow-x-scroll no-scrollbar">
      {isLoading
        ? [1, 2, 3, 4].map((_, index) => (
            <div
              key={index}
              className="flex-shrink-0 py-2 px-4 md:py-2 text-white rounded-md text-sm cursor-pointer w-96"
            >
              <SkeletonLoader1 />
            </div>
          ))
        : data1?.data?.slice(0, 6).map((doc, index) => (
            <div
              key={index}
              className="flex-shrink-0 bg-secondaryBackground py-2 px-4 md:px-10 md:py-2 text-white rounded-md text-sm cursor-pointer"
            >
              <Link
                to={`/gamedetails/${doc?.eventType}/${doc?.eventId}/${
                  doc?.eventType == "cricket"
                    ? "4"
                    : doc?.eventType == "soccer"
                    ? "1"
                    : "2" // {4:cricket, 1:soccer, 2:tennis}
                }/?isPlayFlag=${encodeURIComponent(
                  doc?.isPlayFlag || doc?.matchOdds?.isPlay
                )}&eventName=${encodeURIComponent(
                  doc?.eventName
                )}&seriesName=${encodeURIComponent(
                  doc?.seriesName
                )}&marketId=${encodeURIComponent(
                  doc?.marketId
                )}&eventDateOrEventTime=${encodeURIComponent(
                  doc?.eventDate || doc?.eventTime
                )}`}
                state={{
                  item: doc,
                }}
              >
                <div className="flex gap-2 md:gap-5 items-center justify-around animate-blink ">
                  <img
                    src={
                      doc?.eventType === "cricket"
                        ? cricketBatIcon
                        : doc?.eventType === "soccer"
                        ? SoccerBallIcon
                        : TennisBallIcon
                    }
                    className="w-5 h-5 text-white"
                    alt="icon"
                  />
                  <span className="whitespace-nowrap">{doc?.eventName}</span>
                </div>
              </Link>
            </div>
          ))}
    </div>
  );
};

export default LatestEvent;
