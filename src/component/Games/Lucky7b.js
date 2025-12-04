import React, { useContext, useEffect, useRef, useState } from "react";
import CardsUi from "../common/CardsUi";
import Timer from "../common/Timer";
import { useCookies } from "react-cookie";
import { Link, useLocation } from "react-router-dom";
import { useQuery, useQueryClient } from "react-query";
import {
  // casinoGameOdds,
  // casinoGameTopTenResult,
  casinoIndividualResult,
} from "../../helpers/casino";
import useCountdown from "../../hook/useCountdown";
import cardsData, {
  cardShapeForAndarBahar,
  cardVariant,
} from "../../assets/cards/data";
import BetModal from "../common/BetModal";
import PlaceBet from "../common/PlaceBet";
import Header from "../common/Header";
import HeaderTab from "../common/HeaderTab";
import GradientButton from "../common/GradientButton";

import SevenOdds from "../common/SevenOdds";
import { getMyCurrentCasinoBets } from "../../helpers/currentBet";
import Frame from "../common/Frame";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import { PlaceBetUseContext } from "../../Context/placeBetContext";
import CasinoMobileBetPopup from "../../PopUps/CasinoMobileBetPopup";
import cricketBall from "../../assets/Cricket_ball.svg";
import CasinoBetPopup from "../../PopUps/CasinoBetPopup";
import useScrollFixed from "../../hook/useFixed";
import { getMyCasinoBetHistory } from "../../helpers/betHistory";
import useFilterIndividualBetHistory from "../../hook/useFilterIndividualBetHistory";
import IndividualBetHistoryTable from "../common/IndividualBetHistoryTable";
import { getLuckySevenGameData } from "../../helpers/IndividualGameDataHelper";
import { decodedTokenData, signout } from "../../helpers/auth";

const Lucky7b = ({
  myCurrentCasinoBets,
  refetchCurrentBets,
  refetchCasinoBetHistory,
  CasinoBetHistory,
  casinoSpecialPermission,
  casinoData,
}) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  const location = useLocation();
  const item = location.state?.item;

  const queryClient = useQueryClient();

  const [Countdown, setCountdown] = useState(0);

  const [cardData, setCardData] = useState([]);
  const [individualResultData, setIndividualResultData] = useState(null);
  const [isBetModalOpen, setIsBetModalOpen] = useState(false);
  const [bet, setBet] = useState(false);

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

  // const {
  //   isLoading: isLoadingOdds,
  //   data: casinoData,
  //   isSuccess: isSuccessOdds,
  //   refetch: refetchOdds,
  // } = useQuery(
  //   ["casinoGameOdds", { cookies, slug: item?.slug }],
  //   () => casinoGameOdds(cookies, item?.slug),
  //   {
  //     keepPreviousData: true, // Add this option
  //   }
  // );

  // const {
  //   isLoading: isLoadingTopTenResult,
  //   data: toptenResult,
  //   isSuccess: isSuccessTopTenResult,
  //   refetch: refetchTopTenResult,
  // } = useQuery(
  //   ["casinoGameTopTenResult", { cookies, slug: item?.slug }],
  //   () => casinoGameTopTenResult(cookies, item?.slug),
  //   {
  //     keepPreviousData: true, // Add this option
  //   }
  // );

  //individual bet history
  const filteredBetHistory = useFilterIndividualBetHistory(
    CasinoBetHistory,
    individualResultData
  );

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
    // toptenResult?.error === "Token has expired" ||
    // toptenResult?.error === "Invalid token" ||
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
      casinoData?.data?.data?.data?.t1?.[0].autotime != ""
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

  // const remainingTime = useCountdown(Countdown, handleCountdownEnd);
  // const endTime = new Date().getTime() + remainingTime * 1000;
  const { remainingTime, endTime } = useCountdown(
    Countdown,
    handleCountdownEnd
  );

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

  const desiredOrder = ["Low Card", "Card 7", "High Card"];
  const getResultText = (result) => {
    // console.log(result);
    switch (result) {
      case "1":
        return "L";
      case "2":
        return "H";
      case "0":
        return "T";
    }
  };
  // result modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  //individual game data
  const individualResultDesc = getLuckySevenGameData(
    individualResultData?.desc
  );

  useEffect(() => {
    if (latestBetData && casinoData?.data?.data?.data?.t2) {
      const currentOdds = casinoData?.data?.data?.data?.t2.find(
        (data) => data.sid || data.sectionId === latestBetData.sid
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
          min={casinoData?.data?.data?.data?.t2?.[0]?.min}
          max={casinoData?.data?.data?.data?.t2?.[0]?.max}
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
            <div className="md:block hidden">
              <Header
                gameName={item?.gameName}
                min={casinoData?.data?.data?.data?.t2?.[0]?.min}
                max={casinoData?.data?.data?.data?.t2?.[0]?.max}
                mid={cardData?.mid}
              />
            </div>
            <div className="casino-video">
              <Frame item={item} />
              {/* cards */}
              <div className="absolute top-2 left-2">
                <img
                  src={cardsData?.find((c) => c.code == cardData?.C1)?.image}
                  className="h-[24px] md:h-[34px] rounded-sm img-fluid img-card-casino"
                  alt={cardsData?.find((c) => c.code == cardData?.C1)?.name}
                />
              </div>
              {/* Timer */}
              <div className="absolute bottom-2 right-2">
                <Timer time={endTime} />
              </div>
            </div>
            {/* odds */}
            {/* odds */}
            {/* odds */}
            {Array.isArray(casinoData?.data?.data?.data?.t2) && (
              <div className=" lucky7a casino-detail">
                <div className="casino-table">
                  {/* Top Section - Low Card, Card 7, High Card */}
                  <div className="casino-table-full-box">
                    {/* Low Card */}
                    <div className="lucky7low">
                      <div className="casino-odds text-center">
                        {casinoData?.data?.data?.data?.t2?.find(
                          (item) => item.nat === "Low Card"
                        )?.rate || "0"}
                      </div>
                      {remainingTime <= 3 ||
                      casinoData?.data?.data?.data?.t2?.find(
                        (item) => item.nat === "Low Card"
                      )?.gstatus === "0" ? (
                        <div className="casino-odds-box back casino-odds-box-theme suspended-box">
                          <span className="casino-odds">Low Card</span>
                        </div>
                      ) : (
                        <div
                          className="casino-odds-box back casino-odds-box-theme cursor-pointer hover:bg-blue-400"
                          onClick={(e) => {
                            setPlaceBet(true);
                            const lowCardItem =
                              casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "Low Card"
                              );
                            const newBetData = {
                              betName: lowCardItem?.nat,
                              boxColor: "bg-[#72bbef]",
                              matchOdd: lowCardItem?.rate,
                              stake: 0,
                              mid: cardData?.mid,
                              sid: lowCardItem?.sid,
                              oddType: "casino_odds",
                              oddCategory: "Back",
                            };
                            setBetData(newBetData);
                            setLatestBetData(newBetData);
                          }}
                        >
                          <span className="casino-odds">Low Card</span>
                        </div>
                      )}
                      <div className="casino-nation-book text-center" />
                    </div>

                    {/* Card 7 */}
                    <div className="lucky7">
                      <img
                        src={cardVariant.find((v) => v.code === "7")?.image}
                        alt="Card 7"
                      />
                    </div>

                    {/* High Card */}
                    <div className="lucky7high">
                      <div className="casino-odds text-center">
                        {casinoData?.data?.data?.data?.t2?.find(
                          (item) => item.nat === "High Card"
                        )?.rate || "0"}
                      </div>
                      {remainingTime <= 3 ||
                      casinoData?.data?.data?.data?.t2?.find(
                        (item) => item.nat === "High Card"
                      )?.gstatus === "0" ? (
                        <div className="casino-odds-box back casino-odds-box-theme suspended-box">
                          <span className="casino-odds">High Card</span>
                        </div>
                      ) : (
                        <div
                          className="casino-odds-box back casino-odds-box-theme cursor-pointer hover:bg-blue-400"
                          onClick={(e) => {
                            setPlaceBet(true);
                            const highCardItem =
                              casinoData?.data?.data?.data?.t2?.find(
                                (item) => item.nat === "High Card"
                              );
                            const newBetData = {
                              betName: highCardItem?.nat,
                              boxColor: "bg-[#72bbef]",
                              matchOdd: highCardItem?.rate,
                              stake: 0,
                              mid: cardData?.mid,
                              sid: highCardItem?.sid,
                              oddType: "casino_odds",
                              oddCategory: "Back",
                            };
                            setBetData(newBetData);
                            setLatestBetData(newBetData);
                          }}
                        >
                          <span className="casino-odds">High Card</span>
                        </div>
                      )}
                      <div className="casino-nation-book text-center" />
                    </div>
                  </div>

                  {/* Middle Section - Even/Odd & Red/Black */}
                  <div className="casino-table-box mt-3">
                    <div className="casino-table-left-box">
                      {/* Even */}
                      <div className="lucky7odds">
                        <div className="casino-odds text-center">
                          {casinoData?.data?.data?.data?.t2?.find(
                            (item) => item.nat === "Even"
                          )?.rate || "0"}
                        </div>
                        {remainingTime <= 3 ||
                        casinoData?.data?.data?.data?.t2?.find(
                          (item) => item.nat === "Even"
                        )?.gstatus === "0" ? (
                          <div className="casino-odds-box back casino-odds-box-theme suspended-box">
                            <span className="casino-odds">Even</span>
                          </div>
                        ) : (
                          <div
                            className="casino-odds-box back casino-odds-box-theme cursor-pointer hover:bg-blue-400"
                            onClick={(e) => {
                              setPlaceBet(true);
                              const evenItem =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Even"
                                );
                              const newBetData = {
                                betName: evenItem?.nat,
                                boxColor: "bg-[#72bbef]",
                                matchOdd: evenItem?.rate,
                                stake: 0,
                                mid: cardData?.mid,
                                sid: evenItem?.sid,
                                oddType: "casino_odds",
                                oddCategory: "Back",
                              };
                              setBetData(newBetData);
                              setLatestBetData(newBetData);
                            }}
                          >
                            <span className="casino-odds">Even</span>
                          </div>
                        )}
                        <div className="casino-nation-book text-center" />
                      </div>

                      {/* Odd */}
                      <div className="lucky7odds">
                        <div className="casino-odds text-center">
                          {casinoData?.data?.data?.data?.t2?.find(
                            (item) => item.nat === "Odd"
                          )?.rate || "0"}
                        </div>
                        {remainingTime <= 3 ||
                        casinoData?.data?.data?.data?.t2?.find(
                          (item) => item.nat === "Odd"
                        )?.gstatus === "0" ? (
                          <div className="casino-odds-box back casino-odds-box-theme suspended-box">
                            <span className="casino-odds">Odd</span>
                          </div>
                        ) : (
                          <div
                            className="casino-odds-box back casino-odds-box-theme cursor-pointer hover:bg-blue-400"
                            onClick={(e) => {
                              setPlaceBet(true);
                              const oddItem =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Odd"
                                );
                              const newBetData = {
                                betName: oddItem?.nat,
                                boxColor: "bg-[#72bbef]",
                                matchOdd: oddItem?.rate,
                                stake: 0,
                                mid: cardData?.mid,
                                sid: oddItem?.sid,
                                oddType: "casino_odds",
                                oddCategory: "Back",
                              };
                              setBetData(newBetData);
                              setLatestBetData(newBetData);
                            }}
                          >
                            <span className="casino-odds">Odd</span>
                          </div>
                        )}
                        <div className="casino-nation-book text-center" />
                      </div>
                    </div>

                    <div className="casino-table-right-box">
                      {/* Red */}
                      <div className="lucky7odds">
                        <div className="casino-odds text-center">
                          {casinoData?.data?.data?.data?.t2?.find(
                            (item) => item.nat === "Red"
                          )?.rate || "0"}
                        </div>
                        {remainingTime <= 3 ||
                        casinoData?.data?.data?.data?.t2?.find(
                          (item) => item.nat === "Red"
                        )?.gstatus === "0" ? (
                          <div className="casino-odds-box back casino-odds-box-theme suspended-box">
                            <span className="">
                              <img
                                src={
                                  cardShapeForAndarBahar.filter((v) =>
                                    v.lucky.includes("Red")
                                  )[1]?.image
                                }
                                alt="Red Card"
                                className="h-4 my-1 inline"
                              />
                              <img
                                src={
                                  cardShapeForAndarBahar.filter((v) =>
                                    v.lucky.includes("Red")
                                  )[0]?.image
                                }
                                alt="Red Card"
                                className="h-4 my-1 inline"
                              />
                            </span>
                          </div>
                        ) : (
                          <div
                            className="casino-odds-box back casino-odds-box-theme cursor-pointer hover:bg-blue-400"
                            onClick={(e) => {
                              setPlaceBet(true);
                              const redItem =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Red"
                                );
                              const newBetData = {
                                betName: redItem?.nat,
                                boxColor: "bg-[#72bbef]",
                                matchOdd: redItem?.rate,
                                stake: 0,
                                mid: cardData?.mid,
                                sid: redItem?.sid,
                                oddType: "casino_odds",
                                oddCategory: "Back",
                              };
                              setBetData(newBetData);
                              setLatestBetData(newBetData);
                            }}
                          >
                            <span className="">
                              <img
                                src={
                                  cardShapeForAndarBahar.filter((v) =>
                                    v.lucky.includes("Red")
                                  )[1]?.image
                                }
                                alt="Red Card"
                                className="h-4 my-1 inline"
                              />
                              <img
                                src={
                                  cardShapeForAndarBahar.filter((v) =>
                                    v.lucky.includes("Red")
                                  )[0]?.image
                                }
                                alt="Red Card"
                                className="h-4 my-1 inline"
                              />
                            </span>
                          </div>
                        )}
                        <div className="casino-nation-book text-center" />
                      </div>

                      {/* Black */}
                      <div className="lucky7odds">
                        <div className="casino-odds text-center">
                          {casinoData?.data?.data?.data?.t2?.find(
                            (item) => item.nat === "Black"
                          )?.rate || "0"}
                        </div>
                        {remainingTime <= 3 ||
                        casinoData?.data?.data?.data?.t2?.find(
                          (item) => item.nat === "Black"
                        )?.gstatus === "0" ? (
                          <div className="casino-odds-box back casino-odds-box-theme suspended-box">
                            <span className="">
                              <img
                                src={
                                  cardShapeForAndarBahar.filter((v) =>
                                    v.lucky.includes("Black")
                                  )[1]?.image
                                }
                                alt="Black Card"
                                className="h-4 my-1 inline"
                              />
                              <img
                                src={
                                  cardShapeForAndarBahar.filter((v) =>
                                    v.lucky.includes("Black")
                                  )[0]?.image
                                }
                                alt="Black Card"
                                className="h-4 my-1 inline"
                              />
                            </span>
                          </div>
                        ) : (
                          <div
                            className="casino-odds-box back casino-odds-box-theme cursor-pointer hover:bg-blue-400"
                            onClick={(e) => {
                              setPlaceBet(true);
                              const blackItem =
                                casinoData?.data?.data?.data?.t2?.find(
                                  (item) => item.nat === "Black"
                                );
                              const newBetData = {
                                betName: blackItem?.nat,
                                boxColor: "bg-[#72bbef]",
                                matchOdd: blackItem?.rate,
                                stake: 0,
                                mid: cardData?.mid,
                                sid: blackItem?.sid,
                                oddType: "casino_odds",
                                oddCategory: "Back",
                              };
                              setBetData(newBetData);
                              setLatestBetData(newBetData);
                            }}
                          >
                            <span className="">
                              <img
                                src={
                                  cardShapeForAndarBahar.filter((v) =>
                                    v.lucky.includes("Black")
                                  )[1]?.image
                                }
                                alt="Black Card"
                                className="h-4 my-1 inline"
                              />
                              <img
                                src={
                                  cardShapeForAndarBahar.filter((v) =>
                                    v.lucky.includes("Black")
                                  )[0]?.image
                                }
                                alt="Black Card"
                                className="h-4 my-1 inline"
                              />
                            </span>
                          </div>
                        )}
                        <div className="casino-nation-book text-center" />
                      </div>
                    </div>
                  </div>

                  {/* Card Lines Section */}
                  <div className="casino-table-box mt-3">
                    {/* Line 1: A, 2, 3 */}
                    <div className="lucky7cards">
                      <div className="casino-odds w-100 text-center">
                        {casinoData?.data?.data?.data?.t2?.find(
                          (item) => item.nat === "Line 1"
                        )?.rate || "0"}
                      </div>
                      <div className="card-odd-box-container">
                        {["A", "2", "3"].map((cardCode, index) => {
                          const cardItem =
                            casinoData?.data?.data?.data?.t2?.find(
                              (item) =>
                                item.nat === "Line 1"
                            );
                          return (
                            <div className="card-odd-box" key={index}>
                              {remainingTime <= 3 ||
                              cardItem?.gstatus === "0" ? (
                                <div className="suspended-box">
                                  <img
                                    src={
                                      cardVariant.find(
                                        (v) => v.code === cardCode
                                      )?.image
                                    }
                                    alt={`Card ${cardCode}`}
                                  />
                                </div>
                              ) : (
                                <div
                                  className="cursor-pointer"
                                  onClick={(e) => {
                                    setPlaceBet(true);
                                    const newBetData = {
                                      betName: cardItem?.nat,
                                      boxColor: "bg-[#72bbef]",
                                      matchOdd: cardItem?.rate,
                                      stake: 0,
                                      mid: cardData?.mid,
                                      sid: cardItem?.sid,
                                      oddType: "casino_odds",
                                      oddCategory: "Back",
                                    };
                                    setBetData(newBetData);
                                    setLatestBetData(newBetData);
                                  }}
                                >
                                  <img
                                    src={
                                      cardVariant.find(
                                        (v) => v.code === cardCode
                                      )?.image
                                    }
                                    alt={`Card ${cardCode}`}
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div className="casino-nation-book text-center w-100" />
                    </div>

                    {/* Line 2: 4, 5, 6 */}
                    <div className="lucky7cards">
                      <div className="casino-odds w-100 text-center">
                        {casinoData?.data?.data?.data?.t2?.find(
                          (item) => item.nat === "Line 2"
                        )?.rate || "0"}
                      </div>
                      <div className="card-odd-box-container">
                        {["4", "5", "6"].map((cardCode, index) => {
                          const cardItem =
                            casinoData?.data?.data?.data?.t2?.find(
                              (item) =>
                               item.nat === "Line 2"
                            );
                          return (
                            <div className="card-odd-box" key={index}>
                              {remainingTime <= 3 ||
                              cardItem?.gstatus === "0" ? (
                                <div className="suspended-box">
                                  <img
                                    src={
                                      cardVariant.find(
                                        (v) => v.code === cardCode
                                      )?.image
                                    }
                                    alt={`Card ${cardCode}`}
                                  />
                                </div>
                              ) : (
                                <div
                                  className="cursor-pointer"
                                  onClick={(e) => {
                                    setPlaceBet(true);
                                    const newBetData = {
                                      betName: cardItem?.nat,
                                      boxColor: "bg-[#72bbef]",
                                      matchOdd: cardItem?.rate,
                                      stake: 0,
                                      mid: cardData?.mid,
                                      sid: cardItem?.sid,
                                      oddType: "casino_odds",
                                      oddCategory: "Back",
                                    };
                                    setBetData(newBetData);
                                    setLatestBetData(newBetData);
                                  }}
                                >
                                  <img
                                    src={
                                      cardVariant.find(
                                        (v) => v.code === cardCode
                                      )?.image
                                    }
                                    alt={`Card ${cardCode}`}
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div className="casino-nation-book text-center w-100" />
                    </div>

                    {/* Line 3: 8, 9, 10 */}
                    <div className="lucky7cards">
                      <div className="casino-odds w-100 text-center">
                        {casinoData?.data?.data?.data?.t2?.find(
                          (item) => item.nat === "Line 3"
                        )?.rate || "0"}
                      </div>
                      <div className="card-odd-box-container">
                        {["8", "9", "10"].map((cardCode, index) => {
                          const cardItem =
                            casinoData?.data?.data?.data?.t2?.find(
                              (item) =>
                             item.nat === "Line 3"
                            );
                          return (
                            <div className="card-odd-box" key={index}>
                              {remainingTime <= 3 ||
                              cardItem?.gstatus === "0" ? (
                                <div className="suspended-box">
                                  <img
                                    src={
                                      cardVariant.find(
                                        (v) => v.code === cardCode
                                      )?.image
                                    }
                                    alt={`Card ${cardCode}`}
                                  />
                                </div>
                              ) : (
                                <div
                                  className="cursor-pointer"
                                  onClick={(e) => {
                                    setPlaceBet(true);
                                    const newBetData = {
                                      betName: cardItem?.nat,
                                      boxColor: "bg-[#72bbef]",
                                      matchOdd: cardItem?.rate,
                                      stake: 0,
                                      mid: cardData?.mid,
                                      sid: cardItem?.sid,
                                      oddType: "casino_odds",
                                      oddCategory: "Back",
                                    };
                                    setBetData(newBetData);
                                    setLatestBetData(newBetData);
                                  }}
                                >
                                  <img
                                    src={
                                      cardVariant.find(
                                        (v) => v.code === cardCode
                                      )?.image
                                    }
                                    alt={`Card ${cardCode}`}
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div className="casino-nation-book text-center w-100" />
                    </div>

                    {/* Line 4: J, Q, K */}
                    <div className="lucky7cards">
                      <div className="casino-odds w-100 text-center">
                        {casinoData?.data?.data?.data?.t2?.find(
                          (item) => item.nat === "Line 4"
                        )?.rate || "0"}
                      </div>
                      <div className="card-odd-box-container">
                        {["J", "Q", "K"].map((cardCode, index) => {
                          const cardItem =
                            casinoData?.data?.data?.data?.t2?.find(
                              (item) =>
                                item.nat === "Line 4"
                            );
                          return (
                            <div className="card-odd-box" key={index}>
                              {remainingTime <= 3 ||
                              cardItem?.gstatus === "0" ? (
                                <div className="suspended-box">
                                  <img
                                    src={
                                      cardVariant.find(
                                        (v) => v.code === cardCode
                                      )?.image
                                    }
                                    alt={`Card ${cardCode}`}
                                  />
                                </div>
                              ) : (
                                <div
                                  className="cursor-pointer"
                                  onClick={(e) => {
                                    setPlaceBet(true);
                                    const newBetData = {
                                      betName: cardItem?.nat,
                                      boxColor: "bg-[#72bbef]",
                                      matchOdd: cardItem?.rate,
                                      stake: 0,
                                      mid: cardData?.mid,
                                      sid: cardItem?.sid,
                                      oddType: "casino_odds",
                                      oddCategory: "Back",
                                    };
                                    setBetData(newBetData);
                                    setLatestBetData(newBetData);
                                  }}
                                >
                                  <img
                                    src={
                                      cardVariant.find(
                                        (v) => v.code === cardCode
                                      )?.image
                                    }
                                    alt={`Card ${cardCode}`}
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div className="casino-nation-book text-center w-100" />
                    </div>
                  </div>

                  {/* All Cards Section */}
                  <div className="casino-table-full-box lucky7acards mt-3">
                    <div className="casino-odds w-100 text-center">
                      {casinoData?.data?.data?.data?.t2?.find(
                        (item) => item.nat === "Card 1"
                      )?.rate || "0"}
                    </div>
                    {[
                      "1",
                      "2",
                      "3",
                      "4",
                      "5",
                      "6",
                      "7",
                      "8",
                      "9",
                      "10",
                      "J",
                      "Q",
                      "K",
                    ].map((cardCode, index) => {
                      const cardItem = casinoData?.data?.data?.data?.t2?.find(
                        (item) =>
                          item.nat === `Card ${cardCode}` ||
                          item.nation === `Card ${cardCode}`
                      );
                      return (
                        <div className="card-odd-box" key={index}>
                          {remainingTime <= 3 || cardItem?.gstatus === "0" ? (
                            <div className="suspended-box">
                              <img
                                src={
                                  cardVariant.find((v) => v.code === cardCode)
                                    ?.image
                                }
                                alt={`Card ${cardCode}`}
                              />
                            </div>
                          ) : (
                            <div
                              className="cursor-pointer"
                              onClick={(e) => {
                                setPlaceBet(true);
                                const newBetData = {
                                  betName: cardItem?.nat,
                                  boxColor: "bg-[#72bbef]",
                                  matchOdd: cardItem?.rate,
                                  stake: 0,
                                  mid: cardData?.mid,
                                  sid: cardItem?.sid,
                                  oddType: "casino_odds",
                                  oddCategory: "Back",
                                };
                                setBetData(newBetData);
                                setLatestBetData(newBetData);
                              }}
                            >
                              <img
                                src={
                                  cardVariant.find((v) => v.code === cardCode)
                                    ?.image
                                }
                                alt={`Card ${cardCode}`}
                              />
                            </div>
                          )}
                          <div className="casino-nation-book" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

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
                      <div className="grid grid-cols-1 place-items-center my-4">
                        <div className="col-span-1 w-full place-items-start relative">
                          <div className="flex gap-2 items-center justify-center">
                            {individualResultData?.cards
                              ?.split(",")
                              ?.slice(0, 3)
                              ?.map((item) => (
                                <img
                                  className="md:h-[54px] h-[34px] "
                                  src={
                                    cardsData.find((v) => v.code == item).image
                                  }
                                />
                              ))}
                          </div>

                          <div className="flex flex-col justify-center items-center mt-4">
                            <div className="flex flex-col justify-center items-center mt-4">
                              {/* {individualResultData?.desc
                                ?.split("*")
                                .map((item, index) => {
                                  const parts = item.split("|");
                                  const label = parts[0];
                                  const details = parts.slice(1).join(" | ");

                                  const displayLabel =
                                    index === 0
                                      ? "Result"
                                      : index === 1
                                      ? "Dragon"
                                      : "Tiger";
                                  console.log(displayLabel);
                                  return (
                                    <p key={index}>
                                      {index === 0 ? (
                                        `Result: ${label}`
                                      ) : (
                                        <span>{displayLabel}: </span>
                                      )}
                                      {details}
                                    </p>
                                  );
                                })} */}
                              {individualResultDesc && (
                                <div className="shadow-2xl border border-1 p-4 ">
                                  <div className="flex flex-col">
                                    <div className="text-black/60 text-md font-normal">
                                      Winner :
                                      <span className="mx-1 text-black">
                                        {individualResultDesc.winner}
                                      </span>
                                    </div>
                                  </div>

                                  <div className="text-black/60 text-md font-normal">
                                    Odd/Even:
                                    <span className="mx-1 text-black">
                                      {individualResultDesc.type}
                                    </span>
                                  </div>
                                  <div className="text-black/60 text-md font-normal">
                                    Color:
                                    <span className="mx-1 text-black">
                                      {individualResultDesc.color}
                                    </span>
                                  </div>

                                  <div className="text-black/60 text-md font-normal">
                                    Card:
                                    <span className="mx-1 text-black">
                                      {individualResultDesc.card}
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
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
                  odds={null}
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
        <div className="fixed inset-0 flex  items-start justify-center z-[99999]">
          <div className="absolute top-0 inset-0  bg-gray-900 opacity-50"></div>

          <div className="relative top-[-10px] w-full max-w-md mx-auto z-[9999]" style={{zIndex:'9999'}}>
            <CasinoMobileBetPopup
              time={remainingTime}
              gameType="casino"
              gameName={item?.slug}
              item={item}
              odds={null}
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
              bet={bet}
              game={item.gameName}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Lucky7b;
