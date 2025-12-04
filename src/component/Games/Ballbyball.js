import React, { useContext, useEffect, useRef, useState } from "react";
import { useCookies } from "react-cookie";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "../common/Header";
import { useQuery, useQueryClient } from "react-query";
import { casinoIndividualResult } from "../../helpers/casino";
import CardsUi from "../common/CardsUi";
import Timer from "../common/Timer";
import cardsData from "../../assets/cards/data";
import useCountdown from "../../hook/useCountdown";
import BetModal from "../common/BetModal";
import PlaceBet from "../common/PlaceBet";
import HeaderTab from "../common/HeaderTab";
import ComplexOdds from "../common/ComplexOdds";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import Frame from "../common/Frame";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faTrophy } from "@fortawesome/free-solid-svg-icons";
import { getMyCurrentCasinoBets } from "../../helpers/currentBet";
import CasinoMobileBetPopup from "../../PopUps/CasinoMobileBetPopup";
import CasinoBetPopup from "../../PopUps/CasinoBetPopup";
import cricketBall from "../../assets/Cricket_ball.svg";
import useScrollFixed from "../../hook/useFixed";
import { getMyCasinoBetHistory } from "../../helpers/betHistory";
import useFilterIndividualBetHistory from "../../hook/useFilterIndividualBetHistory";
import IndividualBetHistoryTable from "../common/IndividualBetHistoryTable";
import { decodedTokenData, signout } from "../../helpers/auth";

const Ballbyball = ({
  myCurrentCasinoBets,
  refetchCurrentBets,
  refetchCasinoBetHistory,
  CasinoBetHistory,
  casinoSpecialPermission,
  casinoData,
}) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const navigate = useNavigate();

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  const location = useLocation();
  const item = location.state?.item;
  const queryClient = useQueryClient();

  const [Countdown, setCountdown] = useState(0);
  const {
    placeBet,
    setPlaceBet,
    betData,
    setBetData,
    latestBetData,
    setLatestBetData,
  } = useContext(PlaceBetUseContext);

  const latestBetDataRef = useRef(betData); // Track the latest bet data with a ref

  const isFixed = useScrollFixed();

  const [cardData, setCardData] = useState([]);
  const [individualResultData, setIndividualResultData] = useState(null);
  const [isBetModalOpen, setIsBetModalOpen] = useState(false);
  const [bet, setBet] = useState(false);

  const [resultId, setResultId] = useState(false);
  const {
    isLoading: isLoadingIndividualResult,
    data: IndividualResult,
    isSuccess: isSuccessIndividualResult,
    refetch: refetchIndividualResult,
  } = useQuery(
    ["casinoIndividualResult", { cookies, resultId }],
    () => casinoIndividualResult(cookies, resultId),
    {
      enabled: false,
    }
  );

  if (
    casinoData?.error === "Token has expired" ||
    casinoData?.error === "Invalid token" ||
    IndividualResult?.error === "Token has expired" ||
    IndividualResult?.error === "Invalid token"
  ) {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  }

  useEffect(() => {
    if (
      casinoData &&
      casinoData?.data?.data?.data &&
      casinoData?.data?.data?.data?.status !== "error" &&
      casinoData?.data?.data?.data?.t1?.[0]?.autotime != ""
    ) {
      setCountdown(
        parseInt(casinoData?.data?.data?.data?.t1?.[0]?.autotime || 0)
      );
      setCardData(casinoData?.data?.data?.data?.t1?.[0]);
    }
  }, [casinoData]);

  const handleCountdownEnd = () => {
    queryClient.invalidateQueries([
      "casinoGameOdds",
      { cookies, slug: item?.slug },
    ]);

    refetchCurrentBets();

    refetchCasinoBetHistory();

    queryClient.invalidateQueries([
      "casinoGameTopTenResult",
      { cookies, slug: item?.slug },
    ]);
  };

  const { remainingTime, endTime } = useCountdown(
    Countdown,
    handleCountdownEnd
  );

  //call game odd api on the basis of remaining time
  if (
    remainingTime == 35 ||
    remainingTime == 30 ||
    remainingTime == 20 ||
    remainingTime == 25 ||
    remainingTime == 15 ||
    remainingTime == 10
  ) {
    queryClient.invalidateQueries([
      "casinoGameOdds",
      { cookies, slug: item?.slug },
    ]);
    queryClient.invalidateQueries([
      "casinoGameTopTenResult",
      { cookies, slug: item?.slug },
    ]);
    refetchCurrentBets();
    refetchCasinoBetHistory();
  }

  const getResultText = (result) => {
    switch (result) {
      case "11":
        return "T";
      case "21":
        return "L";
      case "31":
        return "D";
      default:
        return "T";
    }
  };

  // Helper functions for the odds display
  const getOddValue = (item) => {
    // For ballbyball, we need to determine which odd to show
    // You might need to adjust this based on your specific data structure
    if (item.trate && item.trate !== "0") return item.trate;
    if (item.lrate && item.lrate !== "0") return item.lrate;
    if (item.drate && item.drate !== "0") return item.drate;
    return "0";
  };

  const getMaxValue = (item) => {
    return item.max || cardData?.max || "25000";
  };

  const formatMaxValue = (maxValue) => {
    if (!maxValue) return "25K";
    if (maxValue >= 1000) {
      return `${maxValue / 1000}K`;
    }
    return maxValue;
  };

  const isMarketSuspended = (item) => {
    // Market is suspended when remaining time is <= 3 or based on item status
    return remainingTime <= 3;
  };

  const getMarketTitle = (item) => {
    return isMarketSuspended(item) ? "SUSPENDED" : "OPEN";
  };

  // result modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredBetHistory = useFilterIndividualBetHistory(
    CasinoBetHistory,
    individualResultData
  );

  useEffect(() => {
    if (latestBetData && casinoData?.data?.data?.data?.t2) {
      const currentOdds = casinoData?.data?.data?.data?.t2.find(
        (data) => data.sid === latestBetData.sid
      );

      // Check if matchOdd has changed and prevent unnecessary updates
      if (
        currentOdds &&
        currentOdds.matchOdd !== latestBetDataRef.current.matchOdd &&
        betData.oddType === "casino_odds"
      ) {
        // Avoid updating if already suspended or matchOdd has not changed
        if (remainingTime <= 4) {
          setLatestBetData((prev) => ({
            ...prev,
            matchOdd: "SUSPENDED",
          }));
        }
        if (latestBetData.mid != currentOdds.mid) {
          setPlaceBet(false);
        }
      }
    }
  }, [remainingTime]); // Add the necessary dependencies

  return (
    <>
      <div className="block md:hidden w-full">
        <Header
          gameName={item?.gameName}
          min={cardData?.min}
          max={cardData?.max}
          mid={cardData?.mid}
        />
      </div>
      <HeaderTab
        bet={bet}
        setBet={setBet}
        mid={cardData?.mid}
        myCurrentCasinoBets={myCurrentCasinoBets}
      />
      {!bet && (
        <div className="flex relative w-full h-full">
          <div className="center-container">
            <div className="w-full relative">
              <div className="hidden md:block w-full">
                <Header
                  gameName={item?.gameName}
                  min={cardData?.min}
                  max={cardData?.max}
                  mid={cardData?.mid}
                />
              </div>
              <div className="casino-video">
                <Frame item={item} />
                {/* cards */}
                <div className="absolute top-0 left-1">
                  <h1 className="text-white text-xs md:text-sm my-0 font-semibold uppercase">
                    Tiger
                  </h1>
                  <div className="flex gap-1 justify-start items-center">
                    {cardsData &&
                      cardsData.find((i) => i.code == cardData?.C1) && (
                        <img
                          src={
                            cardsData.find((i) => i.code == cardData?.C1).image
                          }
                          className="h-[24px] md:h-[34px] rounded-sm img-fluid"
                          alt={
                            cardsData.find((i) => i.code == cardData?.C1).name
                          }
                        />
                      )}
                    {cardsData &&
                      cardsData.find((i) => i.code == cardData?.C2) && (
                        <img
                          src={
                            cardsData.find((i) => i.code == cardData?.C2).image
                          }
                          className="h-[24px] md:h-[34px] rounded-sm img-fluid"
                          alt={
                            cardsData.find((i) => i.code == cardData?.C2).name
                          }
                        />
                      )}
                    {cardsData &&
                      cardsData.find((i) => i.code == cardData?.C3) && (
                        <img
                          src={
                            cardsData.find((i) => i.code == cardData?.C3).image
                          }
                          className="h-[24px] md:h-[34px] rounded-sm img-fluid"
                          alt={
                            cardsData.find((i) => i.code == cardData?.C3).name
                          }
                        />
                      )}
                  </div>
                  <h1 className="text-white text-xs md:text-sm my-0 font-semibold uppercase">
                    Lion
                  </h1>
                  <div className="flex gap-1 justify-start items-center">
                    {cardsData &&
                      cardsData.find((i) => i.code == cardData?.C4) && (
                        <img
                          src={
                            cardsData.find((i) => i.code == cardData?.C4).image
                          }
                          className="h-[24px] md:h-[34px] rounded-sm img-fluid"
                          alt={
                            cardsData.find((i) => i.code == cardData?.C4).name
                          }
                        />
                      )}
                    {cardsData &&
                      cardsData.find((i) => i.code == cardData?.C5) && (
                        <img
                          src={
                            cardsData.find((i) => i.code == cardData?.C5).image
                          }
                          className="h-[24px] md:h-[34px] rounded-sm img-fluid"
                          alt={
                            cardsData.find((i) => i.code == cardData?.C5).name
                          }
                        />
                      )}
                    {cardsData &&
                      cardsData.find((i) => i.code == cardData?.C6) && (
                        <img
                          src={
                            cardsData.find((i) => i.code == cardData?.C6).image
                          }
                          className="h-[24px] md:h-[34px] rounded-sm img-fluid"
                          alt={
                            cardsData.find((i) => i.code == cardData?.C6).name
                          }
                        />
                      )}
                  </div>
                  <h1 className="text-white text-xs md:text-sm my-0 font-semibold uppercase">
                    Dragon
                  </h1>
                  <div className="flex gap-1 justify-start items-center">
                    {cardsData &&
                      cardsData.find((i) => i.code == cardData?.C7) && (
                        <img
                          src={
                            cardsData.find((i) => i.code == cardData?.C7).image
                          }
                          className="h-[24px] md:h-[34px] rounded-sm img-fluid"
                          alt={
                            cardsData.find((i) => i.code == cardData?.C7).name
                          }
                        />
                      )}
                    {cardsData &&
                      cardsData.find((i) => i.code == cardData?.C8) && (
                        <img
                          src={
                            cardsData.find((i) => i.code == cardData?.C8).image
                          }
                          className="h-[24px] md:h-[34px] rounded-sm img-fluid"
                          alt={
                            cardsData.find((i) => i.code == cardData?.C8).name
                          }
                        />
                      )}
                    {cardsData &&
                      cardsData.find((i) => i.code == cardData?.C9) && (
                        <img
                          src={
                            cardsData.find((i) => i.code == cardData?.C9).image
                          }
                          className="h-[24px] md:h-[34px] rounded-sm img-fluid"
                          alt={
                            cardsData.find((i) => i.code == cardData?.C9).name
                          }
                        />
                      )}
                  </div>
                </div>
                {/* Timer */}
                <div className="absolute bottom-2 right-2">
                  <Timer time={endTime} />
                </div>
              </div>
            </div>

            {/* New Odds Structure */}
            <div className="casino-detail detail-page-container position-relative">
              <div className="game-market market-6 container-fluid container-fluid-5">
                <div className="market-title row row5">Runs</div>
                <div className="market-header row row5">
                  <div className="col-12 col-md-4 d-none d-md-block">
                    <div className="market-row">
                      <div className="market-nation-detail" />
                      <div className="market-odd-box back">
                        <b>Back</b>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-4 d-none d-md-block">
                    <div className="market-row">
                      <div className="market-nation-detail" />
                      <div className="market-odd-box back">
                        <b>Back</b>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="market-row">
                      <div className="market-nation-detail" />
                      <div className="market-odd-box back">
                        <b>Back</b>
                      </div>
                    </div>
                  </div>
                  <div className="fancy-min-max-box" />
                </div>
                <div className="market-body row row5">
                  {Array.isArray(casinoData?.data?.data?.data?.t2) &&
                    casinoData?.data?.data?.data?.t2?.map((item, index) => {
                      const isSuspended = isMarketSuspended(item);
                      const marketTitle = getMarketTitle(item);

                      return (
                        <div
                          className="col-12 col-md-4"
                          key={item.sid || index}
                        >
                          <div
                            className="fancy-market"
                            data-title={marketTitle}
                          >
                            <div className="market-row">
                              <div className="market-nation-detail">
                                <span className="market-nation-name pointer">
                                  {item.nation}
                                </span>
                              </div>
                              <div
                                className={`blb-box ${
                                  isSuspended ? "suspended-box" : ""
                                }`}
                              >
                                <div className="market-odd-box back">
                                  {isSuspended ? (
                                    <span className="market-odd">-</span>
                                  ) : casinoSpecialPermission ? (
                                    <div
                                      onClick={(e) => {
                                        setPlaceBet(true);
                                        const newBetData = {
                                          betName: item.nation,
                                          boxColor: "bg-[#72bbef]",
                                          matchOdd: getOddValue(item),
                                          stake: 0,
                                          mid: cardData?.mid,
                                          sid: item.sid,
                                          oddType: "casino_odds",
                                          oddCategory: "",
                                        };
                                        setBetData(newBetData);
                                        setLatestBetData(newBetData);
                                      }}
                                      className="cursor-pointer"
                                    >
                                      <span className="market-odd">
                                        {getOddValue(item)}
                                      </span>
                                      <span className="market-volume">
                                        {getMaxValue(item)}
                                      </span>
                                    </div>
                                  ) : (
                                    <div
                                      onClick={(e) => {
                                        setPlaceBet(true);
                                        const newBetData = {
                                          betName: item.nation,
                                          boxColor: "bg-[#72bbef]",
                                          matchOdd: getOddValue(item),
                                          stake: 0,
                                          mid: cardData?.mid,
                                          sid: item.sid,
                                          oddType: "casino_odds",
                                          oddCategory: "",
                                        };
                                        setBetData(newBetData);
                                        setLatestBetData(newBetData);
                                      }}
                                      className="cursor-pointer"
                                    >
                                      <span className="market-odd">
                                        {getOddValue(item)}
                                      </span>
                                      <span className="market-volume">
                                        {getMaxValue(item)}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="fancy-min-max-box">
                                <div className="fancy-min-max">
                                  <span className="w-100 d-block">
                                    Min: {item.min || cardData?.min || 50}.00
                                  </span>
                                  <span className="w-100 d-block">
                                    Max:{" "}
                                    {formatMaxValue(item.max || cardData?.max)}
                                  </span>
                                </div>
                              </div>
                            </div>
                            {/* Exposure display - Only show when not suspended */}
                            {!isSuspended && (
                              <div className="exposure-display text-red-600 text-center text-xs mt-1">
                                {(() => {
                                  const filteredBet =
                                    myCurrentCasinoBets?.currentCasinoBets
                                      ?.filter(
                                        (doc) =>
                                          doc.currentBet.mid == cardData?.mid
                                      )
                                      ?.filter(
                                        (doc) =>
                                          doc.currentBet.oddType ===
                                            "casino_odds" &&
                                          doc.currentBet.sid === item.sid &&
                                          doc.exposure.isPreviousExposure ==
                                            false
                                      )
                                      .sort(
                                        (a, b) =>
                                          new Date(b.createdAt) -
                                          new Date(a.createdAt)
                                      )?.[0];
                                  return filteredBet?.exposure?.exposure
                                    ? `Exposure: ${filteredBet.exposure.exposure}`
                                    : "";
                                })()}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Remark section */}
              <div className="casino-remark mt-1">
                <div className="remark-icon">
                  <img
                    src="https://g1ver.sprintstaticdata.com/v77/static/front/img/icons/remark.png"
                    alt="Remark"
                  />
                </div>
                <marquee scrollamount={3}>
                  {casinoData?.data?.data?.data?.t1?.[0]?.remark ||
                    "Results are based on stream only. Score board may be different or updated later."}
                </marquee>
              </div>
            </div>

            {/* result start */}
            <div className="casino-last-result-title">
              <span>Last Result</span>
              <span>
                <Link
                  to="/reports/casino-results"
                  className="cursor-pointer"
                  state={{
                    casinoGameSlug: item?.slug,
                  }}
                >
                  View All
                </Link>
              </span>
            </div>
            {isModalOpen && (
              <div className="fixed inset-0 flex items-center justify-center z-50">
                <div
                  className="absolute inset-0 bg-gray-900 opacity-50"
                  onClick={() => {
                    setIsModalOpen(!isModalOpen);
                    setIndividualResultData(undefined);
                  }}
                ></div>

                <div className="bg-white md:relative  absolute top-0 w-full z-50  max-w-3xl mx-auto">
                  <div className="flex bg-secondaryBackground text-white py-3 px-4 justify-between items-center border-b mb-4">
                    <h2 className="text-xl font-bold">{item.gameName}</h2>
                    <button
                      className=" focus:outline-none"
                      onClick={() => {
                        setIsModalOpen(!isModalOpen);
                        setIndividualResultData(undefined);
                      }}
                    >
                      <i className="cursor-pointer fa-solid fa-xmark text-red-500 hover:text-red-400"></i>
                    </button>
                  </div>
                  {individualResultData ? (
                    <div className="my-3 w-full ">
                      <div>
                        <h4 className=" flex justify-end items-center text-sm font-semibold px-2">
                          Round Id:{individualResultData?.mid}
                        </h4>
                      </div>
                      <div className="grid md:grid-cols-3 grid-cols-1 gap-10 place-items-center my-4">
                        <div className="col-span-1 md:border-e md:px-4 w-fit md:w-full place-items-start relative">
                          <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                            Tiger
                          </h1>
                          <div className="flex gap-1 items-center justify-center">
                            {individualResultData?.cards
                              ?.split(",")
                              ?.filter((_, index) => (index + 0) % 3 === 0) // Run only for indices that are multiples of 3
                              ?.map((item, idx) => (
                                <img
                                  key={idx}
                                  className="md:h-[54px] h-[34px] "
                                  src={
                                    cardsData.find((v) => v.code == item)?.image
                                  }
                                  alt={`Card ${item}`}
                                />
                              ))}
                          </div>
                          {individualResultData?.win == "11" && (
                            <div className="absolute text-success text-2xl -right-10 top-1/2 animate-bounce">
                              <FontAwesomeIcon
                                style={{ color: "green" }}
                                icon={faTrophy}
                              />
                            </div>
                          )}
                        </div>
                        <div className="col-span-1 md:border-e md:px-4 w-fit md:w-full place-items-start relative">
                          <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                            Lion
                          </h1>
                          <div className="flex gap-1 items-center justify-center">
                            {individualResultData?.cards
                              ?.split(",")
                              ?.filter((_, index) => (index + 2) % 3 === 0) // Run only for indices 1, 4, 7, etc.
                              ?.map((item, idx) => (
                                <img
                                  key={idx}
                                  className="md:h-[54px] h-[34px] "
                                  src={
                                    cardsData.find((v) => v.code == item)?.image
                                  }
                                  alt={`Card ${item}`}
                                />
                              ))}
                          </div>
                          {individualResultData?.win == "21" && (
                            <div className="absolute text-success text-2xl -left-10 top-1/2 animate-bounce">
                              <FontAwesomeIcon
                                style={{ color: "green" }}
                                icon={faTrophy}
                              />
                            </div>
                          )}
                        </div>
                        <div className="col-span-1 md:border-e md:px-4 w-fit md:w-full place-items-start relative">
                          <h1 className="md:text-lg flex justify-center items-center text-sm uppercase font-semibold">
                            Dragon
                          </h1>
                          <div className="flex gap-1 items-center justify-center">
                            {individualResultData?.cards
                              ?.split(",")
                              ?.filter((_, index) => (index + 1) % 3 === 0) // Run only for indices 2, 5, 8, etc.
                              ?.map((item, idx) => (
                                <img
                                  key={idx}
                                  className="md:h-[54px] h-[34px] "
                                  src={
                                    cardsData.find((v) => v.code == item)?.image
                                  }
                                  alt={`Card ${item}`}
                                />
                              ))}
                          </div>
                          {individualResultData?.win == "31" && (
                            <div className="absolute text-success text-2xl -left-10 top-1/2 animate-bounce">
                              <FontAwesomeIcon
                                style={{ color: "green" }}
                                icon={faTrophy}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                      {/* table */}
                      <div>
                        {!filteredBetHistory.length <= 0 && (
                          <IndividualBetHistoryTable
                            data={filteredBetHistory}
                          />
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex justify-center items-center my-4">
                      <i className="fa fa-spinner fa-spin"/>
                    </div>
                  )}
                </div>
              </div>
            )}
            <div className="casino-last-results">
              {casinoData?.data?.data?.result ? (
                casinoData?.data?.data?.result?.map((item, index) => (
                  <span
                    key={index}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsModalOpen(true);
                      casinoIndividualResult(cookies, item.mid).then((res) => {
                        setIndividualResultData(res?.data?.data?.[0]);
                      });
                    }}
                    className={`result cursor-pointer ${
                      item.result == 1 ? "result-a" : "result-b"
                    }`}
                  >
                    {getResultText(item.result)}
                  </span>
                ))
              ) : (
                <>
                  <span className="result result-b">T</span>
                  <span className="result result-a">D</span>
                </>
              )}
            </div>
            {/* result end */}
          </div>
          <div className="sidebar right-sidebar casino-right-sidebar sticky overflow-hidden">
            <div className="sidebar-box my-bet-container">
              <div className={`${!placeBet ? "block" : "hidden"}`}>
                <h1 className="px-2 py-1 bg-secondaryBackground text-white">
                  Place Bet
                </h1>
              </div>
              <div className={`${placeBet ? "block" : "hidden"}`}>
                <CasinoBetPopup
                  time={remainingTime}
                  gameType="casino"
                  gameName={item?.slug}
                  item={item}
                  refetchCurrentBets={refetchCurrentBets}
                  myCurrentBets={myCurrentCasinoBets}
                />
              </div>
            </div>
            <div className="h-full">
              <PlaceBet
                data={myCurrentCasinoBets}
                game={item?.gameName}
                bet={bet}
              />
            </div>
          </div>
        </div>
      )}
      <div className={`${placeBet ? "block" : "hidden"}`}>
        <div className="fixed inset-0 flex  items-start justify-center z-50 md:hidden">
          <div className="absolute top-0 inset-0  bg-gray-900 opacity-50"></div>

          <div className="relative top-[-10px] w-full max-w-md mx-auto z-50">
            <CasinoMobileBetPopup
              time={remainingTime}
              gameType="casino"
              gameName={item?.slug}
              item={item}
              refetchCurrentBets={refetchCurrentBets}
              myCurrentBets={myCurrentCasinoBets}
            />
          </div>
        </div>
      </div>
      {bet && (
        <div className="md:w-[100%] md:hidden   md:ms-1 h-fit  flex-col">
          {/*  */}
          <div className="h-screen">
            <PlaceBet
              data={myCurrentCasinoBets}
              game={item?.gameName}
              bet={bet}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Ballbyball;
