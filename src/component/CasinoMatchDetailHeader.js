import moment from "moment";
import React from "react";
import scoreboard from "../assets/scoreboard.webp";
import { getScoreData } from "../helpers/score";
import { useQuery } from "react-query";
import { useCookies } from "react-cookie";
import { casinoCricketGameScore } from "../helpers/casino";

const CasinoMatchDetailHeader = ({ gameSlug, marketId, gameName }) => {
  const [cookies, setCookie] = useCookies(["user"]);

  const { isLoading, data } = useQuery(
    [
      "casinoCricketScore",
      {
        cookies,
        marketId: marketId,
        slug: gameSlug,
      },
    ],
    () => casinoCricketGameScore(cookies, marketId, gameSlug),
    {
      refetchInterval: marketId ? 1000 : false,
      refetchIntervalInBackground: true,
      enabled: !!marketId, // Ensure eventId is present
      keepPreviousData: true,
    }
  );

  return (
    <div>
      {gameName != "casino-cricket" && (
        <div className="text-sm md:text-md flex justify-between bg-secondaryBackground text-white w-full py-2 px-2">
          {/* <h3 className="font-semibold text-start">{item?.eventName}</h3> */}
          <div className="font-semibold text-end">
            {" "}
            {/* {moment(item?.eventDate || item?.eventTime).format("lll")} (IST) */}
          </div>
        </div>
      )}
      {gameName == "casino-cricket" && (
        <div className="w-full relative">
          <div className="relative w-full h-24 md:h-24 p-1">
            <img
              src={scoreboard}
              alt="scoreboard"
              className="w-full h-full object-cover object-bottom"
            />
            <div className="absolute top-0 left-0 w-full h-full bg-custom-gradient"></div>
          </div>
          <div className="container absolute top-2 md:top-3 left-0 grid grid-cols-3 text-center text-white m-auto justify-items-center">
            <div className="font-bold text-sm w-24 md:w-28">
              <div>
                {data?.data?.data?.data?.spnnation1 || gameSlug == "SUPEROVER"
                  ? "RSA"
                  : "AUS"}
              </div>
              <div>{data?.data?.data?.data?.score1 || "0-0 (0.0)"}</div>
              <div>
                {" "}
                CRR : {data?.data?.data?.data?.spnrunrate1 || "0"} | RRR:{" "}
                {data?.data?.data?.data?.spnreqrate1 || "0"}{" "}
              </div>
            </div>
            <div className="font-bold text-lg m-auto w-36 md:w-full text-center">
              <p className="text-[10px] md:text-sm uppercase">
                {data?.data?.data?.data?.spnmessage}
              </p>
              <p className="tracking-[8px]">
                {data?.data?.data?.length == 0 ? (
                  <>
                    {[0, 0, 0, 0, 0, 0].map((item, index) => (
                      <span
                        key={index}
                        className={`rounded-full bg-[#0D7A8E] pl-[7px] md:mr-2`}
                      >
                        {item}
                      </span>
                    ))}
                  </>
                ) : (
                  <>
                    {data?.data?.data?.data?.balls?.map((doc, index) => (
                      <span
                        key={index}
                        className={`${
                          doc.includes("w") ? "bg-red-500" : ""
                        } rounded-full bg-[#0D7A8E] pl-[7px] md:mr-2`}
                      >
                        {doc ? (doc.includes("ww") ? "w" : doc) : "-"}
                      </span>
                    ))}
                  </>
                )}
              </p>
            </div>
            <div className="font-bold text-sm w-24 md:w-28">
              <div>
                {data?.data?.data?.data?.spnnation2 || gameSlug == "SUPEROVER"
                  ? "ENG"
                  : "IND"}
              </div>
              <div>{data?.data?.data?.data?.score2 || "0-0 (0.0)"}</div>
              <div>
                {" "}
                CRR : {data?.data?.data?.data?.spnrunrate2 || "0"} | RRR:{" "}
                {data?.data?.data?.data?.spnreqrate2 || "0"}{" "}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CasinoMatchDetailHeader;
