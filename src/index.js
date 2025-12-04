import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { RouterProvider } from "react-router-dom";
import router from "./routes";
import { QueryClient, QueryClientProvider } from "react-query";
import { CookiesProvider } from "react-cookie";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import PlaceBetContext from "./Context/placeBetContext";
import { ThemeProvider } from "./helpers/themeHelper";
import SearchContext from "./Context/searchContext";
import GameListContext from "./Context/HomeGamesContext";

const queryClient = new QueryClient();
const root = ReactDOM.createRoot(document.getElementById("root"));

// 🔴 Add this BEFORE render so it runs on app startup
window.addEventListener("error", (e) => {
  if (
    e.message?.includes("ChunkLoadError") ||
    e.message?.includes("Loading chunk") ||
    e.message?.includes("dynamically imported module")
  ) {
    console.warn("Global chunk load error detected, reloading app...");
    window.location.reload();
  }
});

root.render(
  <React.StrictMode>
    <GameListContext>
    <SearchContext>
      <PlaceBetContext>
        <QueryClientProvider client={queryClient}>
          <CookiesProvider>
            <ThemeProvider>
              <RouterProvider router={router} />
              <ToastContainer />
            </ThemeProvider>
          </CookiesProvider>
        </QueryClientProvider>
      </PlaceBetContext>
    </SearchContext>
    </GameListContext>
  </React.StrictMode>
);

// // 🔴 Service Worker registration for automatic updates
// if ("serviceWorker" in navigator) {
//   window.addEventListener("load", () => {
//     navigator.serviceWorker
//       .register("/service-worker.js")
//       .then((registration) => {
//         console.log("SW registered:", registration);

//         registration.onupdatefound = () => {
//           const installingWorker = registration.installing;
//           installingWorker.onstatechange = () => {
//             if (installingWorker.state === "installed") {
//               if (navigator.serviceWorker.controller) {
//                 // New content available, reload page
//                 console.log("New version available, reloading...");
//                 window.location.reload();
//               }
//             }
//           };
//         };
//       })
//       .catch((err) => console.error("SW registration failed:", err));
//   });
// }
