import React, { Suspense, lazy } from "react";
import { createBrowserRouter, Route, Router } from "react-router-dom";
import ErrorBoundary from "../component/ErrorBoundary";
import AuthRedirect from "../HOC/AuthRedirect";
import PrivateRoute from "../HOC/PrivateRoute";

// Helper to retry lazy imports if chunk fails
function lazyWithRetry(importFunc) {
  return React.lazy(() =>
    importFunc().catch((error) => {
      const isChunkError =
        String(error).includes("ChunkLoadError") ||
        String(error).includes("Loading chunk") ||
        String(error).includes("dynamically imported module");

      if (isChunkError) {
        console.warn("Chunk load failed. Waiting for internet...");

        return new Promise((resolve, reject) => {
          const onOnline = () => {
            window.removeEventListener("online", onOnline);

            importFunc()
              .then(resolve)
              .catch((err) => {
                console.error("Retry after online failed:", err);
                // reload in case chunk hash is outdated
                window.location.reload();
                reject(err);
              });
          };

          window.addEventListener("online", onOnline);
        });
      }

      throw error;
    })
  );
}

// Lazy load the page components
const App = lazyWithRetry(() => import("../App"));
const Home = lazyWithRetry(() => import("../pages/Home"));
const Cricket = lazyWithRetry(() => import("../pages/Cricket"));
const Soccer = lazyWithRetry(() => import("../pages/Soccer"));
const Tennis = lazyWithRetry(() => import("../pages/Tennis"));
const GameDetails = lazyWithRetry(() => import("../pages/GameDetails"));
const AccountStatement = lazyWithRetry(() =>
  import("../pages/AccountStatement")
);
const CurrentBet = lazyWithRetry(() => import("../pages/CurrentBet"));
const CasinoResult = lazyWithRetry(() => import("../pages/CasinoResult"));
const SignIn = lazyWithRetry(() => import("../pages/SignIn"));
const Deposit = lazyWithRetry(() => import("../pages/Deposit"));
const Withdrawal = lazyWithRetry(() => import("../pages/Withdrawal"));
const ProfitLoss = lazyWithRetry(() => import("../pages/ProfitLoss"));
const BetHistory = lazyWithRetry(() => import("../pages/BetHistory"));
const UnSetteledBet = lazyWithRetry(() => import("../pages/UnSetteledBet"));
const All = lazyWithRetry(() => import("../pages/All"));
const NotFound = lazyWithRetry(() => import("../pages/NotFound"));
const Casino = lazyWithRetry(() => import("../pages/Casino"));
const CasinoGame = lazyWithRetry(() => import("../component/CasinoGame"));
const SportVideo = lazyWithRetry(() => import("../pages/SportVideo"));
const SignUp = lazyWithRetry(() => import("../pages/SignUp"));
const IntCasino = lazyWithRetry(() => import("../pages/IntCasino"));
const Slots = lazyWithRetry(() => import("../pages/Slots"));
const Fantasy = lazyWithRetry(() => import("../pages/Fantasy"));
const Crash = lazyWithRetry(() => import("../pages/OtherCasinoGames/Crash"));
const DashBoard = lazyWithRetry(() => import("../pages/DashBoard"));
const Shooting = lazyWithRetry(() =>
  import("../pages/OtherCasinoGames/Shooting")
);
const TableGames = lazyWithRetry(() =>
  import("../pages/OtherCasinoGames/TableGames")
);
// Assets
import cricketBall from "../assets/Cricket_ball.svg";
import IntCasinoGame from "../component/IntCasinoGame";
// import DashBoard from "../pages/DashBoard";
import LoginInfo from "../pages/LoginInfo";
import SportInplay from "../component/SportInplay";
import UpCommingSportTabs from "../component/UpCommingSportTab";
import Tournament from "../component/Tournament";
import TournamentInner from "../component/TournamentInner";
import SearchResult from "../pages/SearchResult";
import Setting from "../pages/Setting";
import UserLanguage from "../pages/UserLanguage";
import Password from "../pages/Password";
import Ledger from "../pages/Ledger";
import Welcome from "../pages/Welcome";
import LedgerDetails from "../pages/LedgerDetails";
import CasinoFooterList from "../component/CasinoFooter";
import CasinoFooter from "../component/CasinoFooter"
import Logs from "../pages/Logs";
import LoginHistory from "../component/LoginHistory";
import PasswordHistory from "../component/PasswordHistory";
import MainBetHistory from "../pages/MainBetHistory";
import Crousel from "../component/Crousel";

// Create routes with lazy loaded components
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <PrivateRoute>
        <ErrorBoundary>
          <Suspense
            fallback={
              <div className="w-full h-full flex justify-center items-center my-4">
                {/* <img
                  src={cricketBall}
                  className="w-16 h-16 animate-spin"
                  loading="lazy"
                /> */}
              </div>
            }
          >
            <App />
          </Suspense>
        </ErrorBoundary>
      </PrivateRoute>
    ),
    children: [
      {
        path: "",
        element: (
          <Suspense
            fallback={
              <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                {/* <img
                  src={cricketBall}
                  className="w-16 h-16 animate-spin"
                  loading="lazy"
                /> */}
              </div>
            }
          >
            {/* <LoginInfo/> */}
            <Home />
          </Suspense>
        ),
        children: [
          {
            path:"/rules",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <LoginInfo />
              </Suspense>
            ),
          },
           {
            path: "/setting",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
              <Setting />
              </Suspense>
            ),
          },
           {
            path: "/change-password",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
              <Password />
              </Suspense>
            ),
          },
          {
            path: "/userlanguage",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <UserLanguage />
              </Suspense>
            ),
          },
          {
             path:"/inplay",
            index: true,
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <All />
              </Suspense>
            ),
          },
           {
            path:"/upcomming-matches",
            index: true,
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <UpCommingSportTabs />
              </Suspense>
            ),
          },
           {
            path:"/tournament",
            index: true,
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <Tournament />
              </Suspense>
            ),
          },
           {
            path:"/Tournamentinner/:tournamentId",
            index: true,
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <TournamentInner />
              </Suspense>
            ),
          },
          {
            path: "/cricket",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <Cricket showTabs={"Cricket"} />
              </Suspense>
            ),
          },
          //  {
          //   path: "/rules",
          //   element: (
          //     <Suspense
          //       fallback={
          //         <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
          //           <img
          //             src={cricketBall}
          //             className="w-16 h-16 animate-spin"
          //             loading="lazy"
          //           />
          //         </div>
          //       }
          //     >
          //      <LoginInfo />
          //     </Suspense>
          //   ),
          // },
          {
            path: "/dashboard",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <DashBoard />
              </Suspense>
            ),
          },
           {
            path: "/sport-inplay",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <SportInplay />
              </Suspense>
            ),
          },
          {
            path: "/soccer",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img src={cricketBall} className="w-16 h-16 animate-spin" /> */}
                  </div>
                }
              >
                <Soccer showTabs={"Soccer"} />
              </Suspense>
            ),
          },
          {
            path: "/casino",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img src={cricketBall} className="w-16 h-16 animate-spin" /> */}
                  </div>
                }
              >
                <CasinoFooter />
              </Suspense>
            ),
          },
          {
            path: "/tennis",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img src={cricketBall} className="w-16 h-16 animate-spin" /> */}
                  </div>
                }
              >
                <Tennis showTabs={"Tennis"} />
              </Suspense>
            ),
          },
          {
            path: "/search-result",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img src={cricketBall} className="w-16 h-16 animate-spin" /> */}
                  </div>
                }
              >
                <SearchResult />
              </Suspense>
            ),
          },
          {
            path: "/casino-list",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img src={cricketBall} className="w-16 h-16 animate-spin" /> */}
                  </div>
                }
              >
                <Casino showTabs={"Casino"} />
              </Suspense>
            ),
          },
          {
            path: "/int-casino",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <IntCasino showTabs={"Int. Casino"} />
              </Suspense>
            ),
          },
          {
            path: "/slots",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <Slots showTabs={"Slots"} />
              </Suspense>
            ),
          },
          {
            path: "/fantasy",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <Fantasy showTabs={"Fantasy"} />
              </Suspense>
            ),
          },
          {
            path: "/crash-games",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <Crash showTabs={"Crash"} />
              </Suspense>
            ),
          },
          {
            path: "/shooting-games",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <Shooting showTabs={"Shooting"} />
              </Suspense>
            ),
          },
          {
            path: "/table-games",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <TableGames showTabs={"TableGames"} />
              </Suspense>
            ),
          },
          {
            path: "/int-casino-game/:gameId",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <IntCasinoGame />
              </Suspense>
            ),
          },
          {
            path: "/casino-game/:gameName",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <CasinoGame />
              </Suspense>
            ),
          },
          {
            path: "/gamedetails/:gameName/:eventId/:sportId",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <GameDetails />
              </Suspense>
            ),
          },
          {
            path: "/reports/account-statement",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <AccountStatement />
              </Suspense>
            ),
          },
          {
            path: "/ledger",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <Ledger/>
              </Suspense>
            ),
          },{
            path: "/ledger-details/:id",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <LedgerDetails/>
              </Suspense>
            ),
          },
          {
            path: "/reports/profit-loss",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <ProfitLoss />
              </Suspense>
            ),
          },
          {
            path: "/reports/bet-history",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <BetHistory />
              </Suspense>
            ),
          },
             {
            path: "/bet-history",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <MainBetHistory />
              </Suspense>
            ),
          },
                       {
            path: "/crousel",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <Crousel />
              </Suspense>
            ),
          },
          {
            path: "/reports/login-history",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <LoginHistory />
              </Suspense>
            ),
          },
          {
            path: "/reports/password-history",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <PasswordHistory />
              </Suspense>
            ),
          },
           {
            path: "/logs",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <Logs />
              </Suspense>
            ),
          },
          {
            path: "/reports/current-bet",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <CurrentBet />
              </Suspense>
            ),
          },
          {
            path: "/reports/casino-results",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <CasinoResult />
              </Suspense>
            ),
          },
          {
            path: "/reports/unsetteled-bet",
            element: (
              <Suspense
                fallback={
                  <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                    {/* <img
                      src={cricketBall}
                      className="w-16 h-16 animate-spin"
                      loading="lazy"
                    /> */}
                  </div>
                }
              >
                <UnSetteledBet />
              </Suspense>
            ),
          },
        ],
      },
      
      {
        path: "/deposit",
        element: (
          <Suspense
            fallback={
              <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                {/* <img
                  src={cricketBall}
                  className="w-16 h-16 animate-spin"
                  loading="lazy"
                /> */}
              </div>
            }
          >
            <Deposit />
          </Suspense>
        ),
      },
      {
        path: "/withdrawal",
        element: (
          <Suspense
            fallback={
              <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                {/* <img
                  src={cricketBall}
                  className="w-16 h-16 animate-spin"
                  loading="lazy"
                /> */}
              </div>
            }
          >
            <Withdrawal />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/welcome",
    
    children:[
      { index:true,
        element: (
          <Suspense
            fallback={
              <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
                {/* <img
                  src={cricketBall}
                  className="w-16 h-16 animate-spin"
                  loading="lazy"
                /> */}
              </div>
            }
          >
            {/* <LoginInfo/> */}
            <Welcome />
          </Suspense>
        ),
      }
    ]
  },
  {
    path: "/sign-in",
    element: (
      <AuthRedirect>
        <Suspense
          fallback={
            <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
              {/* <img
                src={cricketBall}
                className="w-16 h-16 animate-spin"
                loading="lazy"
              /> */}
            </div>
          }
        >
          <SignIn />
        </Suspense>
      </AuthRedirect>
    ),
  },
  {
    path: "/sign-up",
    element: (
      <AuthRedirect>
        <Suspense
          fallback={
            <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
              {/* <img
                src={cricketBall}
                className="w-16 h-16 animate-spin"
                loading="lazy"
              /> */}
            </div>
          }
        >
          <SignUp />
        </Suspense>
      </AuthRedirect>
    ),
  },
  {
    path: "/sport-video",
    element: (
      <Suspense
        fallback={
          <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
            {/* <img
              src={cricketBall}
              className="w-16 h-16 animate-spin"
              loading="lazy"
            /> */}
          </div>
        }
      >
        <SportVideo />
      </Suspense>
    ),
  },
   {
    path: "/dashboard",
    element: (
        <DashBoard />  
    ),
  },
  {
    path: "*",
    element: (
      <Suspense
        fallback={
          <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
            {/* <img
              src={cricketBall}
              className="w-16 h-16 animate-spin"
              loading="lazy"
            /> */}
          </div>
        }
      >
        <NotFound />
      </Suspense>
    ),
  },
]);

export default router;




// import React, { Suspense, lazy } from "react";
// import { createBrowserRouter, Route, Router } from "react-router-dom";
// import ErrorBoundary from "../component/ErrorBoundary";
// import AuthRedirect from "../HOC/AuthRedirect";
// import PrivateRoute from "../HOC/PrivateRoute";

// // Helper to retry lazy imports if chunk fails
// function lazyWithRetry(importFunc) {
//   return React.lazy(() =>
//     importFunc().catch((error) => {
//       const isChunkError =
//         String(error).includes("ChunkLoadError") ||
//         String(error).includes("Loading chunk") ||
//         String(error).includes("dynamically imported module");

//       if (isChunkError) {
//         console.warn("Chunk load failed. Waiting for internet...");

//         return new Promise((resolve, reject) => {
//           const onOnline = () => {
//             window.removeEventListener("online", onOnline);

//             importFunc()
//               .then(resolve)
//               .catch((err) => {
//                 console.error("Retry after online failed:", err);
//                 // reload in case chunk hash is outdated
//                 window.location.reload();
//                 reject(err);
//               });
//           };

//           window.addEventListener("online", onOnline);
//         });
//       }

//       throw error;
//     })
//   );
// }

// // Lazy load the page components
// const App = lazyWithRetry(() => import("../App"));
// const Home = lazyWithRetry(() => import("../pages/Home"));
// const Cricket = lazyWithRetry(() => import("../pages/Cricket"));
// const Soccer = lazyWithRetry(() => import("../pages/Soccer"));
// const Tennis = lazyWithRetry(() => import("../pages/Tennis"));
// const GameDetails = lazyWithRetry(() => import("../pages/GameDetails"));
// const AccountStatement = lazyWithRetry(() =>
//   import("../pages/AccountStatement")
// );
// const CurrentBet = lazyWithRetry(() => import("../pages/CurrentBet"));
// const CasinoResult = lazyWithRetry(() => import("../pages/CasinoResult"));
// const SignIn = lazyWithRetry(() => import("../pages/SignIn"));
// const Deposit = lazyWithRetry(() => import("../pages/Deposit"));
// const Withdrawal = lazyWithRetry(() => import("../pages/Withdrawal"));
// const ProfitLoss = lazyWithRetry(() => import("../pages/ProfitLoss"));
// const BetHistory = lazyWithRetry(() => import("../pages/BetHistory"));
// const UnSetteledBet = lazyWithRetry(() => import("../pages/UnSetteledBet"));
// const All = lazyWithRetry(() => import("../pages/All"));
// const NotFound = lazyWithRetry(() => import("../pages/NotFound"));
// const Casino = lazyWithRetry(() => import("../pages/Casino"));
// const CasinoGame = lazyWithRetry(() => import("../component/CasinoGame"));
// const SportVideo = lazyWithRetry(() => import("../pages/SportVideo"));
// const SignUp = lazyWithRetry(() => import("../pages/SignUp"));
// const IntCasino = lazyWithRetry(() => import("../pages/IntCasino"));
// const Slots = lazyWithRetry(() => import("../pages/Slots"));
// const Fantasy = lazyWithRetry(() => import("../pages/Fantasy"));
// const Crash = lazyWithRetry(() => import("../pages/OtherCasinoGames/Crash"));
// const DashBoard = lazyWithRetry(() => import("../pages/DashBoard"));
// const Shooting = lazyWithRetry(() =>
//   import("../pages/OtherCasinoGames/Shooting")
// );
// const TableGames = lazyWithRetry(() =>
//   import("../pages/OtherCasinoGames/TableGames")
// );

// // Assets
// import cricketBall from "../assets/Cricket_ball.svg";
// import IntCasinoGame from "../component/IntCasinoGame";
// // import DashBoard from "../pages/DashBoard";
// import LoginInfo from "../pages/LoginInfo";

// // Create routes with lazy loaded components
// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: (
//       <PrivateRoute>
//         <ErrorBoundary>
//           <Suspense
//             fallback={
//               <div className="w-full h-full flex justify-center items-center my-4">
//                 <img
//                   src={cricketBall}
//                   className="w-16 h-16 animate-spin"
//                   loading="lazy"
//                 />
//               </div>
//             }
//           >
//             <App />
//           </Suspense>
//         </ErrorBoundary>
//       </PrivateRoute>
//     ),
//     children: [
//       {
//         path: "",
//         element: (
//           <Suspense
//             fallback={
//               <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                 <img
//                   src={cricketBall}
//                   className="w-16 h-16 animate-spin"
//                   loading="lazy"
//                 />
//               </div>
//             }
//           >
//             {/* <LoginInfo/> */}
//             <Home />
//           </Suspense>
//         ),
//         children: [
//           {
//             index: true,
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <All />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/cricket",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <Cricket showTabs={"Cricket"} />
//               </Suspense>
//             ),
//           },
//           //  {
//           //   path: "/rules",
//           //   element: (
//           //     <Suspense
//           //       fallback={
//           //         <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//           //           <img
//           //             src={cricketBall}
//           //             className="w-16 h-16 animate-spin"
//           //             loading="lazy"
//           //           />
//           //         </div>
//           //       }
//           //     >
//           //      <LoginInfo />
//           //     </Suspense>
//           //   ),
//           // },
//           {
//             path: "/matches",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <DashBoard />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/soccer",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img src={cricketBall} className="w-16 h-16 animate-spin" />
//                   </div>
//                 }
//               >
//                 <Soccer showTabs={"Soccer"} />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/tennis",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img src={cricketBall} className="w-16 h-16 animate-spin" />
//                   </div>
//                 }
//               >
//                 <Tennis showTabs={"Tennis"} />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/casino-list",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img src={cricketBall} className="w-16 h-16 animate-spin" />
//                   </div>
//                 }
//               >
//                 <Casino showTabs={"Casino"} />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/int-casino",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <IntCasino showTabs={"Int. Casino"} />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/slots",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <Slots showTabs={"Slots"} />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/fantasy",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <Fantasy showTabs={"Fantasy"} />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/crash-games",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <Crash showTabs={"Crash"} />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/shooting-games",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <Shooting showTabs={"Shooting"} />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/table-games",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <TableGames showTabs={"TableGames"} />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/int-casino-game/:gameId",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <IntCasinoGame />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/casino-game/:gameName",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <CasinoGame />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/gamedetails/:gameName/:eventId/:sportId",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <GameDetails />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/reports/account-statement",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <AccountStatement />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/reports/profit-loss",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <ProfitLoss />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/reports/bet-history",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <BetHistory />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/reports/current-bet",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <CurrentBet />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/reports/casino-results",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <CasinoResult />
//               </Suspense>
//             ),
//           },
//           {
//             path: "/reports/unsetteled-bet",
//             element: (
//               <Suspense
//                 fallback={
//                   <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                     <img
//                       src={cricketBall}
//                       className="w-16 h-16 animate-spin"
//                       loading="lazy"
//                     />
//                   </div>
//                 }
//               >
//                 <UnSetteledBet />
//               </Suspense>
//             ),
//           },
//         ],
//       },
//       {
//         path: "/deposit",
//         element: (
//           <Suspense
//             fallback={
//               <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                 <img
//                   src={cricketBall}
//                   className="w-16 h-16 animate-spin"
//                   loading="lazy"
//                 />
//               </div>
//             }
//           >
//             <Deposit />
//           </Suspense>
//         ),
//       },
//       {
//         path: "/withdrawal",
//         element: (
//           <Suspense
//             fallback={
//               <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//                 <img
//                   src={cricketBall}
//                   className="w-16 h-16 animate-spin"
//                   loading="lazy"
//                 />
//               </div>
//             }
//           >
//             <Withdrawal />
//           </Suspense>
//         ),
//       },
//     ],
//   },
//   {
//     path: "/sign-in",
//     element: (
//       <AuthRedirect>
//         <Suspense
//           fallback={
//             <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//               <img
//                 src={cricketBall}
//                 className="w-16 h-16 animate-spin"
//                 loading="lazy"
//               />
//             </div>
//           }
//         >
//           <SignIn />
//         </Suspense>
//       </AuthRedirect>
//     ),
//   },
//   {
//     path: "/sign-up",
//     element: (
//       <AuthRedirect>
//         <Suspense
//           fallback={
//             <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//               <img
//                 src={cricketBall}
//                 className="w-16 h-16 animate-spin"
//                 loading="lazy"
//               />
//             </div>
//           }
//         >
//           <SignUp />
//         </Suspense>
//       </AuthRedirect>
//     ),
//   },
//   {
//     path: "/sport-video",
//     element: (
//       <Suspense
//         fallback={
//           <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//             <img
//               src={cricketBall}
//               className="w-16 h-16 animate-spin"
//               loading="lazy"
//             />
//           </div>
//         }
//       >
//         <SportVideo />
//       </Suspense>
//     ),
//   },
//    {
//     path: "/matches",
//     element: (
//         <DashBoard />  
//     ),
//   },
//   {
//     path: "*",
//     element: (
//       <Suspense
//         fallback={
//           <div className="w-full h-full flex justify-center items-center absolute top-0 left-0">
//             <img
//               src={cricketBall}
//               className="w-16 h-16 animate-spin"
//               loading="lazy"
//             />
//           </div>
//         }
//       >
//         <NotFound />
//       </Suspense>
//     ),
//   },
// ]);

// export default router;
