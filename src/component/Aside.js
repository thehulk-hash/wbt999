import React, { useEffect, useMemo, useState } from "react";
import Dropdown from "./Dropdown";
import { useCookies } from "react-cookie";
import { useQuery } from "react-query";
import { Link, useNavigate } from "react-router-dom";
import { getSportsList } from "../helpers/sportslist";
import { decodedTokenData, signout } from "../helpers/auth";
import { getCasinoGamesList } from "../helpers/casino";
import { getMostPopularIntCasinoGamesList } from "../helpers/intcasino";
import useWhiteListData from "../hook/useWhiteListData";

const Aside = ({isOpen,toggleSidebar}) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const navigate = useNavigate();

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  // website settings
  const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

  // Fetch sports list
  const {
    isLoading: isLoadingSports,
    data: dataSports,
    refetch: refetchSports,
  } = useQuery(["sportslist", cookies], () => getSportsList(cookies), {
    enabled: !!cookies, // Only fetch if the user token exists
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

  // Fetch casino games
  const {
    isLoading: isLoadingCasino,
    data: dataCasino,
    refetch: refetchCasino,
  } = useQuery(["casinogames", cookies], () => getCasinoGamesList(cookies), {
    enabled: !!cookies,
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

  console.log(dataCasino);
  

  // Fetch int-casino games list -------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>
  const {
    isLoading: isLoadingMostPopularIntCasino,
    data: dataMostPopularIntCasino,
    refetch: refetchMostPopularIntCasino,
  } = useQuery(
    [
      "mostpopularintcasino",
      {
        cookies: JSON.stringify(cookies),
      },
    ],
    () => getMostPopularIntCasinoGamesList(cookies, 50),
    {
      enabled:
        !!whiteListData?.whiteListData?.isDomainWhiteListedForIntCasinoGames,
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
    }
  );

  // Handle token expiration and signout
  useEffect(() => {
    if (
      dataCasino?.error === "Token has expired" ||
      dataCasino?.error === "Invalid token" ||
      dataMostPopularIntCasino?.error === "Token has expired" ||
      dataMostPopularIntCasino?.error === "Invalid token" ||
      dataSports?.error === "Token has expired" ||
      dataSports?.error === "Invalid token"
    ) {
      signout(userId, removeCookie, () => {
        navigate("/sign-in");
      });
    }
  }, [
    dataCasino,
    dataSports,
    dataMostPopularIntCasino,
    userId,
    removeCookie,
    navigate,
  ]);

  return (
    <div className={`flex flex-col h-screen overflow-y-auto ${isOpen ? "open" : ""}`}>
      {dataMostPopularIntCasino?.gameList?.length > 0 && (
        <Dropdown
          name={"Popular Games"}
          gamelist={dataMostPopularIntCasino?.gameList}
          dropdownOpen={true}
        />
      )}
      {dataCasino?.casinoGames?.length > 0 && (
        <Dropdown
          name={"Our Casino"}
          gamelist={dataCasino?.casinoGames?.map((item) => item?.casinogame)}
          dropdownOpen={false}
        />
      )}
      <Dropdown
        name={"All Sports"}
        gamelist={dataSports?.sportSetting
          ?.map((item) => item?.sport)
          .slice(0, 3)}
        dropdownOpen={true}
      />
    </div>
  );
};

export default Aside;
