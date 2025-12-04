import React, { useEffect, useMemo, useState } from "react";
import { useQuery } from "react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getCasinoGamesList } from "../helpers/casino";
import { decodedTokenData, signout } from "../helpers/auth";
import { useCookies } from "react-cookie";
import {
  getMostPopularIntCasinoGamesList,
  getSingleGameLaunchUrl,
} from "../helpers/intcasino";
import ErrorPopup from "../PopUps/ErrorPopup";
import IntCasinoInfoPopup from "../PopUps/IntCasinoInfoPopup";
import useWhiteListData from "../hook/useWhiteListData";
import SkeletonLoader2 from "../loaders/SkeletonLoader2";
import { useGameList } from "../Context/HomeGamesContext";
const casinoGames = [
  // "mogambo",
  "teen20",
  "dt20",
  "lucky7eu",
  "aaa",
  "dt202",
  "worli",
  "teen",
  "teen8",
  "card32",
  "card32eu",
  // "lucky7",
  // "teen20v1",
  // "lucky5",
  // "roulette12",
  // "roulette13",
  // "roulette11",
  // "poison",
  // "teenunique",
  // "poison20",
  // "joker120",
  // "joker20",
  // "joker1",
  // "teen20c",
  // "btable2",
  // "ourroullete",
  // "superover3",
  // "goal",
  // "ab4",
  // "lucky15",
  // "superover2",
  // "teen41",
  // "teen42",
  // "sicbo2",
  // "teen33",
  // "sicbo",
  // "ballbyball",
  // "teen32",
 
  // "teen9",
  // "poker",
  // "poker20",
  // "poker6",
  // "baccarat",
  // "baccarat2", 
  // "dt6",
  // "dtl20", 
  // "ab20",
  // "abj",  
  // "3cardj",
  // "war",  
  // "worli2",  
  // "btable",
  // "lottcard",
  // "cricketv3",
  // "cmatch20",
  // "cmeter",
  // "teen6",
  // "queen",
  // "race20",
  // "lucky7eu2",
  // "superover",
  // "trap",
  // "patti2",
  // "teensin",
  // "teenmuf",
  // "race17",
  // "teen20b",
  // "trio",
  // "notenum",
  // "kbc",
  // "teen120",
  // "teen1",
  // "ab3",
  // "aaa2",
  // "race2",
  // "teen3",
  // "dum10",
  // "cmeter1",
];

const CasinoFooterList = () => {
  const [cookies, , removeCookie] = useCookies(["user"]);
  const navigate = useNavigate();
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};
  const { gameList, setGameList } = useGameList();

  const { whiteListData } = useWhiteListData();

  // Fetch casino games once
  const { isLoading: isLoadingCasino, data: casinoData } = useQuery(
    ["casinogames", cookies],
    () => getCasinoGamesList(cookies),
    {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000,
    }
  );

  // Only compute ordered list ONCE when raw data arrives
  useEffect(() => {
    if (!casinoData?.casinoGames) return;

    const map = new Map();
    casinoData.casinoGames.forEach(item => {
      const slug = item?.casinogame?.slug?.toLowerCase();
      if (slug) map.set(slug, item);
    });

    console.log({map})

    const ordered = casinoGames
      .map(slug => ({
        slug,
        data: map.get(slug.toLowerCase()) || {casinogame:{
              "_id": "",
              "gameName": "Not Available",
              "provider": "BetFair",
              "gameTvLink": "https://casino.diamondcricketid.com/swiftdizire/?id=",
              "slug": slug
        }},
      }))

    // Update context ONCE
    setGameList(prev => ({ ...prev, CasinoFooter: ordered }));
  }, [casinoData, setGameList]); // ← Only runs when casinoData changes

  // Token expiration
  useEffect(() => {
    if (casinoData?.error === "Token has expired" || casinoData?.error === "Invalid token") {
      signout(userId, removeCookie, () => navigate("/sign-in"));
    }
  }, [casinoData, removeCookie, navigate, userId]);

  const footerGames = gameList.CasinoFooter || [];


  return (
 <div className="container">
   <div className=" casino-list mt-2 w-full">
      {Array.isArray(footerGames) && footerGames.map(({ slug, data }) => (
        <div key={slug} className="casino-list-item">
          <Link
            to={`/casino-game/${slug}`}
            state={{ item: data?.casinogame }}
            className="block"
          >
            <div
              className="casino-list-item-banner"
              style={{
                backgroundImage: `url("https://nd.sprintstaticdata.com/casino-icons/lc/${slug}.jpg"), url("https://nd.sprintstaticdata.com/casino-icons/default.jpg")`,
              }}
            />
          </Link>
        </div>
      ))}
    </div>

 </div>
  );
};

export default CasinoFooterList;




// import React, { useEffect, useMemo, useState } from "react";
// import { useQuery } from "react-query";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import { getCasinoGamesList } from "../helpers/casino";
// import { decodedTokenData, signout } from "../helpers/auth";
// import { useCookies } from "react-cookie";
// import {
//   getMostPopularIntCasinoGamesList,
//   getSingleGameLaunchUrl,
// } from "../helpers/intcasino";
// import ErrorPopup from "../PopUps/ErrorPopup";
// import IntCasinoInfoPopup from "../PopUps/IntCasinoInfoPopup";
// import useWhiteListData from "../hook/useWhiteListData";
// import SkeletonLoader2 from "../loaders/SkeletonLoader2";

// const casinoGames = [
//   // "mogambo",
//   "teen20",
//   "dt20",
//   "lucky7eu",
//   "aaa",
//   "dt202",
//   "worli",
//   "teen",
//   "teen8",
//   "card32",
//   "card32eu",
//   // "lucky7",
//   // "teen20v1",
//   // "lucky5",
//   // "roulette12",
//   // "roulette13",
//   // "roulette11",
//   // "poison",
//   // "teenunique",
//   // "poison20",
//   // "joker120",
//   // "joker20",
//   // "joker1",
//   // "teen20c",
//   // "btable2",
//   // "ourroullete",
//   // "superover3",
//   // "goal",
//   // "ab4",
//   // "lucky15",
//   // "superover2",
//   // "teen41",
//   // "teen42",
//   // "sicbo2",
//   // "teen33",
//   // "sicbo",
//   // "ballbyball",
//   // "teen32",
 
//   // "teen9",
//   // "poker",
//   // "poker20",
//   // "poker6",
//   // "baccarat",
//   // "baccarat2", 
//   // "dt6",
//   // "dtl20", 
//   // "ab20",
//   // "abj",  
//   // "3cardj",
//   // "war",  
//   // "worli2",  
//   // "btable",
//   // "lottcard",
//   // "cricketv3",
//   // "cmatch20",
//   // "cmeter",
//   // "teen6",
//   // "queen",
//   // "race20",
//   // "lucky7eu2",
//   // "superover",
//   // "trap",
//   // "patti2",
//   // "teensin",
//   // "teenmuf",
//   // "race17",
//   // "teen20b",
//   // "trio",
//   // "notenum",
//   // "kbc",
//   // "teen120",
//   // "teen1",
//   // "ab3",
//   // "aaa2",
//   // "race2",
//   // "teen3",
//   // "dum10",
//   // "cmeter1",
// ];

// const CasinoFooterList = () => {
//   const [cookies, setCookie, removeCookie] = useCookies(["user"]);
//   const navigate = useNavigate();

//   // Decode token safely
//   const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

//   // website settings
//   const { baseUrl, whiteListData, isLoading, error } = useWhiteListData();

//   // Fetch our casino games list
//   const {
//     isLoading: isLoadingCasino,
//     data: dataCasino,
//     refetch: isrefetchCasino,
//   } = useQuery(
//     ["casinogames", JSON.stringify(cookies)],
//     () => getCasinoGamesList(cookies),
//     {
//       refetchOnWindowFocus: false,
//       refetchIntervalInBackground: false,
//       keepPreviousData: true,
//     }
//   );

//   // Fetch int-casino games list
//   const {
//     isLoading: isLoadingMostPopularIntCasino,
//     data: dataMostPopularIntCasino,
//     refetch: refetchMostPopularIntCasino,
//   } = useQuery(
//     [
//       "mostpopularintcasino",
//       {
//         cookies: JSON.stringify(cookies),
//       },
//     ],
//     () => getMostPopularIntCasinoGamesList(cookies, 50),
//     {
//       enabled:
//         !!whiteListData?.whiteListData?.isDomainWhiteListedForIntCasinoGames,
//       keepPreviousData: true,
//       refetchOnWindowFocus: false,
//       refetchIntervalInBackground: false,
//       retry: 3,
//       retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30000),
//     }
//   );

//   // Create a map of available games from API for quick lookup
//   const availableGamesMap = useMemo(() => {
//     const map = new Map();
//     if (dataCasino?.casinoGames) {
//       dataCasino.casinoGames.forEach((item) => {
//         const slug = item?.casinogame?.slug?.toLowerCase();
//         if (slug) {
//           map.set(slug, item);
//         }
//       });
//     }
    
//     return map;
//   }, [dataCasino]);

//   // Create ordered games list maintaining the sequence
//   const orderedGamesList = useMemo(() => {
//     return casinoGames.map((slug) => {
//       const gameData = availableGamesMap.get(slug);
//       return {
//         slug,
//         data: gameData || null,
//       }
//     });
//   }, [availableGamesMap]);

//   // Handle token expiration or invalid token
//   useEffect(() => {
//     if (
//       dataCasino?.error === "Token has expired" ||
//       dataCasino?.error === "Invalid token"
//     ) {
//       signout(userId, removeCookie, () => {
//         navigate("/sign-in");
//       });
//     }
//   }, [dataCasino, removeCookie, navigate]);

//   // Handle Int-Casino Game Click
//   const handleIntCasinoGameClick = async (e, gameId, category) => {
//     e.preventDefault();

//     if (!gameId) return;

//     const userScreenType = window.innerWidth <= 768 ? "mobile" : "desktop";

//     try {
//       const proceed = await IntCasinoInfoPopup("(₹ 1 = 1 Point)");

//       if (!proceed) return;

//       const data = await getSingleGameLaunchUrl(
//         cookies,
//         gameId,
//         userScreenType
//       );

//       if (data?.success) {
//         navigate(
//           `/int-casino-game/${gameId}?url=${encodeURIComponent(
//             data.gameLaunchUrl
//           )}`
//         );
//       } else if (data?.success == false) {
//         ErrorPopup(data?.message || data?.error, 3000);
//       } else {
//         ErrorPopup("Unable To Open This Game !!! Contact ID Provider", 3000);
//       }
//     } catch (error) {
//       ErrorPopup(error.message, 3000);
//     }
//   };

//   // Show loader while loading
//   if (isLoadingCasino) {
//     return <SkeletonLoader2 />;
//   }

//   return (
//    <div className="container">
//      <div className=" grid grid-cols-4 gap-3">
//       {orderedGamesList.map((game, index) => {
//         const { slug, data } = game;

//         return (
//           <div key={slug || index} className=" casino-list-item">
//             <Link
//               to={`/casino-game/${slug}`}
//               state={{ item: data?.casinogame || null }}
//               className="block"
//             >
//               <div className="">
//               <img
//                 src={`https://nd.sprintstaticdata.com/casino-icons/lc/${slug}.jpg`}
//                 alt={`${slug}`}
//               ></img>
//               </div>
//             </Link>
//           </div>
//         );
//       })}
//     </div>
//    </div>
//   );
// };

// export default CasinoFooterList;



// // const casinoGames = [
// //   "twenty-twenty-teenpatti",
// //   "teen20v1",
// //   "lucky5", 
// //   "roulette12",
// //   "roulette13",
// //   "roulette11",
// //   "poison",
// //   "teenunique",
// //   "poison20",
// //   "joker120",
// //   "joker20",
  
// // ];

// // const gameDisplayNames = {
// //   "teen20v1": "TeenPatti T-20",
// //   "lucky5": "Lucky 5",
// //   "roulette12": "Roulette 12",
// //   "roulette13": "Roulette 13", 
// //   "roulette11": "Roulette 11",
// //   "poison": "Poison",
// //   "teenunique": "TeenPatti Unique",
// //   "poison20": "Poison 20",
// //   "joker120": "Joker 120",
// //   "joker20": "Joker 20",
// // };