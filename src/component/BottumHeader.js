import React, { useEffect, useRef, useState } from "react";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getSportsList } from "../helpers/sportslist";
import { decodedTokenData, signout } from "../helpers/auth";

const BottumHeader = () => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  // Active Tab
  const [activeTab, setActiveTab] = useState(0);

  // Swipe Indicator
  const [showIndicator, setShowIndicator] = useState(true);

  // Refs for scrolling and error handling
  const tabsContainerRef = useRef(null);
  const activeTabRef = useRef(null);

  // Fetches data for the initial tab and scrolls when tab changes
  useEffect(() => {
    if (activeTabRef.current) {
      activeTabRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
      });
    }
  }, [activeTab]);

  // Handle scroll to hide/show swipe indicator
  useEffect(() => {
    const handleScroll = () => {
      if (tabsContainerRef.current) {
        const scrollLeft = tabsContainerRef.current.scrollLeft;
        const maxScrollLeft =
          tabsContainerRef.current.scrollWidth -
          tabsContainerRef.current.clientWidth;

        setShowIndicator(scrollLeft < maxScrollLeft - 10);
      }
    };

    const container = tabsContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  // Sports List
  const {
    isLoading,
    data: data1,
    refetch,
  } = useQuery(["sportslist", { cookies }], () => getSportsList(cookies), {
    keepPreviousData: true,
  });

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
    <div className="w-full md:w-full">
      <ul className="hidden md:flex gap-8 md:p-[10px_18px] justify-center w-full md:bg-secondaryBackground text-white mb-1">
        <li
          className={`text-sm py-1 md:text-md border-l md:border-l-0 underline-animation font-semibold cursor-pointer shadow-[0_4px_10px_12px_rgba(0,0,0,0.25)] md:shadow-none ${
            pathname === `/` ? "greengradient" : ""
          }`}
        >
          <Link to={"/"}>HOME</Link>
        </li>

        {data1?.sportSetting?.map((doc, index) => (
          <li
            key={index}
            className={`text-sm pl-2 pr-1 py-1 border-l md:text-md md:border-l-0 underline-animation font-semibold cursor-pointer shadow-[0_4px_10px_12px_rgba(0,0,0,0.25)] md:shadow-none ${
              pathname === `/${doc?.sport?.slug}` ? "greengradient" : ""
            } flex justify-center`}
          >
            <Link to={`/${doc?.sport?.slug}`}>
              {doc?.sport?.sportName.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>

      <div className="md:hidden w-full text-white overflow-hidden">
        {/* First Four Items in a Grid */}
        <div className="grid grid-cols-4 mb-2 py-1 place-items-center items-center gap-8 md:gap-8 md:p-[10px_18px] md:bg-secondaryBackground justify-center">
          <li
            className={`text-sm list-none py-1 md:text-md underline-animation font-semibold cursor-pointer md:shadow-none ${
              pathname === `/` ? "greengradient" : "redgradient"
            }`}
          >
            <Link to={"/"}>HOME</Link>
          </li>

          {data1?.sportSetting?.slice(0, 3).map((doc, index) => (
            <li
              key={index}
              className={`text-sm py-1 list-none md:text-md underline-animation font-semibold cursor-pointer md:shadow-none ${
                pathname === `/${doc?.sport?.slug}`
                  ? "greengradient"
                  : "redgradient"
              }`}
            >
              <Link to={`/${doc?.sport?.slug}`}>
                {doc?.sport?.sportName.toUpperCase()}
              </Link>
            </li>
          ))}
        </div>

        {/* Remaining Items in a Scrollable Row */}
        {data1?.sportSetting?.slice(3)?.length > 0 && (
          <div className="w-full relative">
            <div
              ref={tabsContainerRef}
              className="overflow-x-scroll overflow-y-hidden md:overflow-x-hidden no-scrollbar bg-secondaryBackground md:bg-white md:border-b-2 md:border-t-2 md:border-gray-300 shadow-[0_-4px_6px_0px_rgba(0,0,0,0.35)] md:shadow-none"
            >
              {/* Swipe Indicator Animation */}
              {showIndicator && (
                <div className="absolute top-0 right-0 flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-l-lg shadow-md animate-pulse">
                  <span className="text-red-600 text-lg">Swipe</span>
                  <i className="ri-arrow-right-circle-fill text-red-600 text-lg"></i>
                </div>
              )}

              <div className="inline-flex divide-x-1" ref={tabsContainerRef}>
                {data1?.sportSetting
                  ?.slice(3)
                  ?.sort((a, b) => {
                    const aMatches = pathname === `/${a?.sport?.slug}` ? -1 : 1;
                    const bMatches = pathname === `/${b?.sport?.slug}` ? -1 : 1;
                    return aMatches - bMatches;
                  })
                  ?.map((doc, index) => (
                    <Link
                      key={index}
                      to={`/${doc?.sport?.slug}`}
                      ref={activeTab === index ? activeTabRef : null}
                      className={`text-center py-2 px-4 transition duration-300 font-semibold md:font-normal uppercase text-sm whitespace-nowrap ${
                        pathname === `/${doc?.sport?.slug}`
                          ? "border-2 border-white bg-primaryBackground"
                          : "border-transparent"
                      }`}
                      onClick={() => setActiveTab(index)}
                    >
                      {doc?.sport?.sportName.toUpperCase()}
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BottumHeader;
