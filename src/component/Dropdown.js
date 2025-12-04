import React, { useState } from "react";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import { Link, useNavigate } from "react-router-dom";
import {
  getCricketMatchesList,
  getSoccerMatchesList,
  getTennisMatchesList,
} from "../helpers/cricket";
import { decodedTokenData, signout } from "../helpers/auth";
import { getCasinoGamesList } from "../helpers/casino";
import IntCasinoInfoPopup from "../PopUps/IntCasinoInfoPopup";
import { getSingleGameLaunchUrl } from "../helpers/intcasino";
import ErrorPopup from "../PopUps/ErrorPopup";

const Dropdown = ({ name, gamelist, dropdownOpen = true }) => {
  const [dropDown, setdropDown] = useState(dropdownOpen);

  const [changeSymbol, setChangeSymbol] = useState({
    Cricket: false,
    Soccer: false,
    Tennis: false,
  });
  const [eventIds, setEventIds] = useState({});

  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const navigate = useNavigate();

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  const {
    isLoading: isLoadingCricket,
    data: dataCricket,
    refetch: isrefetchCricket,
  } = useQuery(["cricket", { cookies }], () => getCricketMatchesList(cookies), {
    enabled: name === "All Sports",
    keepPreviousData: true, // Keeps previous data while fetching new data
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: false,
    onError: (error) => {
      if (
        error?.message === "Token has expired" ||
        error?.message === "Invalid token"
      ) {
        signout(removeCookie, () => {
          navigate("/sign-in");
        });
      }
    },
  });

  const {
    isLoading: isLoadingSoccer,
    data: dataSoccer,
    refetch: isrefetchSoccer,
  } = useQuery(["soccer", { cookies }], () => getSoccerMatchesList(cookies), {
    enabled: name === "All Sports",
    keepPreviousData: true, // Keeps previous data while fetching new data
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: false,
    onError: (error) => {
      if (
        error?.message === "Token has expired" ||
        error?.message === "Invalid token"
      ) {
        signout(removeCookie, () => {
          navigate("/sign-in");
        });
      }
    },
  });

  const {
    isLoading: isLoadingTennis,
    data: dataTennis,
    refetch: isrefetchTennis,
  } = useQuery(["tennis", { cookies }], () => getTennisMatchesList(cookies), {
    enabled: name === "All Sports",
    keepPreviousData: true, // Keeps previous data while fetching new data
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: false,
    onError: (error) => {
      if (
        error?.message === "Token has expired" ||
        error?.message === "Invalid token"
      ) {
        signout(removeCookie, () => {
          navigate("/sign-in");
        });
      }
    },
  });

  if (
    dataCricket?.error === "Token has expired" ||
    dataCricket?.error === "Invalid token" ||
    dataSoccer?.error === "Token has expired" ||
    dataSoccer?.error === "Invalid token" ||
    dataTennis?.error === "Token has expired" ||
    dataTennis?.error === "Invalid token"
  ) {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  }

  const handleSymbolChange = (sport) => {
    setChangeSymbol((prevChangeSymbol) => ({
      ...prevChangeSymbol,
      [sport]: !prevChangeSymbol[sport],
    }));
  };

  const handleSeriesNameSymbolChange = (item) => {
    setEventIds((prevChangeSymbol) => ({
      ...prevChangeSymbol,
      [item.eventId]: !prevChangeSymbol[item.eventId],
    }));
  };

  // Handle Int-Casino Game Click
  const handleIntCasinoGameClick = async (e, gameId) => {
    e.preventDefault(); // Prevent the default link behavior

    if (!gameId) return;

    // Detect if the user is on mobile or desktop using screen width
    const userScreenType = window.innerWidth <= 768 ? "mobile" : "desktop";

    try {
      const proceed = await IntCasinoInfoPopup("(₹ 1 = 1 Point)");

      if (!proceed) return; // Stop if the popup was closed

      const data = await getSingleGameLaunchUrl(
        cookies,
        gameId,
        userScreenType
      );

      if (data?.success) {
        // ✅ Programmatic navigation with state
        navigate(
          `/int-casino-game/${gameId}?url=${encodeURIComponent(
            data.gameLaunchUrl
          )}`
        );
      } else if (data?.success == false) {
        ErrorPopup(data?.message || data?.error, 3000);
      } else {
        ErrorPopup("Unable To Open This Game !!! Contact ID Provider", 3000);
      }
    } catch (error) {
      ErrorPopup(error.message, 3000);
    }
  };

  return (
    <div className="bg-gray-300 w-[210px] h-auto">
      <div
        onClick={() => setdropDown(!dropDown)}
        className="flex items-center justify-between bg-gradient-to-b from-primaryBackground to-secondaryBackground p-[4px_8px] text-white font-bold cursor-pointer"
      >
        <h4>{name}</h4>
        {dropDown ? (
          <i className="fa-solid fa-angle-up"></i>
        ) : (
          <i className="fa-solid fa-angle-down"></i>
        )}
      </div>
      <ul
        className={`overflow-x-hidden transition-max-height duration-500 ${
          dropDown ? "h-auto" : "max-h-0"
        }`}
      >
        {/* // for cricket tennis and soccer only */}
        {name === "All Sports" &&
          gamelist?.map((doc, index) => (
            <li
              key={index}
              className="border-b border-gray-400 py-[2px] font-normal text-sm"
            >
              <div className="flex items-center justify-start">
                {changeSymbol[
                  doc?.sportName?.charAt(0).toUpperCase() +
                    doc?.sportName?.slice(1)
                ] !== undefined ? (
                  changeSymbol[
                    doc?.sportName?.charAt(0).toUpperCase() +
                      doc?.sportName?.slice(1)
                  ] ? (
                    <span>
                      <i
                        class="fa-solid fa-square-minus m-auto ms-4 cursor-pointer"
                        onClick={() =>
                          handleSymbolChange(
                            doc?.sportName?.charAt(0).toUpperCase() +
                              doc?.sportName?.slice(1)
                          )
                        }
                      ></i>
                    </span>
                  ) : (
                    <span>
                      <i
                        class="fa-solid fa-square-plus m-auto ms-4 cursor-pointer"
                        onClick={() =>
                          handleSymbolChange(
                            doc?.sportName?.charAt(0).toUpperCase() +
                              doc?.sportName?.slice(1)
                          )
                        }
                      ></i>
                    </span>
                  )
                ) : (
                  <span className="ms-2"></span>
                )}
                <div className="block p-[0px_10px] ">
                  {doc?.sportName?.charAt(0).toUpperCase() +
                    doc?.sportName?.slice(1)}
                </div>
              </div>
              <ul
                className={`pl-2 overflow-x-hidden transition-max-height duration-500 ${
                  changeSymbol[
                    doc?.sportName?.charAt(0).toUpperCase() +
                      doc?.sportName?.slice(1)
                  ]
                    ? "h-auto"
                    : "max-h-0"
                }`}
              >
                {changeSymbol[
                  doc?.sportName?.charAt(0).toUpperCase() +
                    doc?.sportName?.slice(1)
                ] &&
                  doc?.sportName?.charAt(0).toUpperCase() +
                    doc?.sportName?.slice(1) ===
                    "Cricket" &&
                  dataCricket?.map((item, index) => (
                    <li
                      key={index}
                      className={`${
                        index !== dataCricket?.length - 1
                          ? "border-b border-gray-400"
                          : ""
                      } py-[2px] font-normal`}
                    >
                      <div className="flex items-center justify-start">
                        {eventIds[item?.eventId] ? (
                          <span>
                            <i
                              class="fa-solid fa-square-minus m-auto ms-4 cursor-pointer"
                              onClick={() => handleSeriesNameSymbolChange(item)}
                            ></i>
                          </span>
                        ) : (
                          <span>
                            <i
                              class="fa-solid fa-square-plus m-auto ms-4 cursor-pointer"
                              onClick={() => handleSeriesNameSymbolChange(item)}
                            ></i>
                          </span>
                        )}
                        <div className="block p-[0px_10px] ">
                          {item?.seriesName}
                        </div>
                      </div>
                      <ul
                        className={`pl-8 overflow-x-hidden transition-max-height duration-500  ${
                          eventIds[item?.eventId] ? "h-auto" : "max-h-0"
                        }`}
                      >
                        <li
                          key={eventIds[item?.eventId]}
                          className="py-[3px] font-light"
                        >
                          <i class="fa-solid fa-caret-right"></i>{" "}
                          <Link
                            to={`/gamedetails/${doc?.slug}/${item?.eventId}/${
                              item?.eventType == "cricket"
                                ? "4"
                                : item?.eventType == "soccer"
                                ? "1"
                                : "2" // {4:cricket, 1:soccer, 2:tennis}
                            }/?isPlayFlag=${encodeURIComponent(
                              item?.isPlayFlag || item?.matchOdds?.isPlay
                            )}&eventName=${encodeURIComponent(
                              item?.eventName
                            )}&seriesName=${encodeURIComponent(
                              item?.seriesName
                            )}&marketId=${encodeURIComponent(
                              item?.marketId
                            )}&eventDateOrEventTime=${encodeURIComponent(
                              item?.eventDate || item?.eventTime
                            )}`}
                            state={{
                              item: item,
                            }}
                          >
                            {item?.eventName}
                          </Link>
                        </li>
                      </ul>
                    </li>
                  ))}
                {changeSymbol[
                  doc?.sportName?.charAt(0).toUpperCase() +
                    doc?.sportName?.slice(1)
                ] &&
                  doc?.sportName?.charAt(0).toUpperCase() +
                    doc?.sportName?.slice(1) ===
                    "Soccer" &&
                  dataSoccer?.map((item, index) => (
                    <li
                      key={index}
                      className={`${
                        index !== dataSoccer?.length - 1
                          ? "border-b border-gray-500"
                          : ""
                      } py-[2px] font-normal`}
                    >
                      <div className="flex items-center justify-start">
                        {eventIds[item?.eventId] ? (
                          <span>
                            <i
                              class="fa-solid fa-square-minus m-auto ms-4 cursor-pointer"
                              onClick={() => handleSeriesNameSymbolChange(item)}
                            ></i>
                          </span>
                        ) : (
                          <span>
                            <i
                              class="fa-solid fa-square-plus m-auto ms-4 cursor-pointer"
                              onClick={() => handleSeriesNameSymbolChange(item)}
                            ></i>
                          </span>
                        )}
                        <div className="block p-[0px_10px] ">
                          {item?.seriesName}
                        </div>
                      </div>
                      <ul
                        className={`pl-8 overflow-hidden transition-max-height duration-500  ${
                          eventIds[item?.eventId] ? "h-auto" : "max-h-0"
                        }`}
                      >
                        <li
                          key={eventIds[item?.eventId]}
                          className="py-[3px] font-light"
                        >
                          <i class="fa-solid fa-caret-right"></i>{" "}
                          <Link
                            to={`/gamedetails/${doc?.slug}/${item?.eventId}/${
                              item?.eventType == "cricket"
                                ? "4"
                                : item?.eventType == "soccer"
                                ? "1"
                                : "2" // {4:cricket, 1:soccer, 2:tennis}
                            }/?isPlayFlag=${encodeURIComponent(
                              item?.isPlayFlag || item?.matchOdds?.isPlay
                            )}&eventName=${encodeURIComponent(
                              item?.eventName
                            )}&seriesName=${encodeURIComponent(
                              item?.seriesName
                            )}&marketId=${encodeURIComponent(
                              item?.marketId
                            )}&eventDateOrEventTime=${encodeURIComponent(
                              item?.eventDate || item?.eventTime
                            )}`}
                            state={{
                              item: item,
                            }}
                          >
                            {item?.eventName}
                          </Link>
                        </li>
                      </ul>
                    </li>
                  ))}
                {changeSymbol[
                  doc?.sportName?.charAt(0).toUpperCase() +
                    doc?.sportName?.slice(1)
                ] &&
                  doc?.sportName?.charAt(0).toUpperCase() +
                    doc?.sportName?.slice(1) ===
                    "Tennis" &&
                  dataTennis?.map((item, index) => (
                    <li
                      key={index}
                      className={`${
                        index !== dataTennis?.length - 1
                          ? "border-b border-gray-500"
                          : ""
                      } py-[2px] font-normal`}
                    >
                      <div className="flex items-center justify-start">
                        {eventIds[item?.eventId] ? (
                          <span>
                            <i
                              class="fa-solid fa-square-minus m-auto ms-4 cursor-pointer"
                              onClick={() => handleSeriesNameSymbolChange(item)}
                            ></i>
                          </span>
                        ) : (
                          <span>
                            <i
                              class="fa-solid fa-square-plus m-auto ms-4 cursor-pointer"
                              onClick={() => handleSeriesNameSymbolChange(item)}
                            ></i>
                          </span>
                        )}
                        <div className="block p-[0px_10px] ">
                          {item?.seriesName}
                        </div>
                      </div>
                      <ul
                        className={`pl-8 overflow-x-hidden transition-max-height duration-500  ${
                          eventIds[item?.eventId] ? "h-auto" : "max-h-0"
                        }`}
                      >
                        <li
                          key={eventIds[item?.eventId]}
                          className="py-[3px] font-light"
                        >
                          <i class="fa-solid fa-caret-right"></i>{" "}
                          <Link
                            to={`/gamedetails/${doc?.slug}/${item?.eventId}/${
                              item?.eventType == "cricket"
                                ? "4"
                                : item?.eventType == "soccer"
                                ? "1"
                                : "2" // {4:cricket, 1:soccer, 2:tennis}
                            }/?isPlayFlag=${encodeURIComponent(
                              item?.isPlayFlag || item?.matchOdds?.isPlay
                            )}&eventName=${encodeURIComponent(
                              item?.eventName
                            )}&seriesName=${encodeURIComponent(
                              item?.seriesName
                            )}&marketId=${encodeURIComponent(
                              item?.marketId
                            )}&eventDateOrEventTime=${encodeURIComponent(
                              item?.eventDate || item?.eventTime
                            )}`}
                            state={{
                              item: doc,
                            }}
                          >
                            {item?.eventName}
                          </Link>
                        </li>
                      </ul>
                    </li>
                  ))}
              </ul>
            </li>
          ))}

        {/* // for casino games only */}
        {name === "Our Casino" &&
          gamelist?.map((doc, index) => (
            <li
              key={index}
              className="border-b border-gray-400 py-[2px] font-normal text-sm"
            >
              <div className="flex items-center justify-start">
                <div
                  className={`block p-[0px_10px] ${
                    (doc?.gameName?.includes("Poker- 1 Day") ||
                      doc?.gameName?.includes("Ander Bahar")) &&
                    "animate-blink"
                  }`}
                >
                  <Link
                    to={`/casino-game/${doc?.slug}`}
                    state={{
                      item: doc,
                    }}
                  >
                    {doc?.gameName?.charAt(0).toUpperCase() +
                      doc?.gameName?.slice(1)}
                  </Link>
                </div>
              </div>
            </li>
          ))}

        {/* // for casino games only */}
        {name === "Popular Games" &&
          gamelist?.map((doc, index) => (
            <li
              key={index}
              className="border-b border-gray-400 py-[2px] font-normal text-sm"
            >
              <div className="flex items-center justify-start">
                <div
                  className={`block p-[0px_10px] ${
                    (doc?.id?.includes("HAK-plinko") ||
                      doc?.id?.includes("GLX-towerrush") ||
                      doc?.id?.includes("SPB-aviator")) &&
                    "animate-blink"
                  }`}
                >
                  <a
                    href="#"
                    onClick={(e) => handleIntCasinoGameClick(e, doc.id)}
                  >
                    {doc?.id}
                  </a>
                </div>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default Dropdown;
