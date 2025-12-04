// src/routes/PrivateRoute.jsx
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { isAuthenticated } from "../helpers/auth";

const PrivateRoute = ({ children }) => {
  const [cookies, setCookie] = useCookies(["user"]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!cookies.token) {
      const stored = JSON.parse(localStorage.getItem("authData") || "{}");

      if (stored.token && stored.expiry > Date.now()) {
        const isProduction = window.location.protocol === "https:";
        setCookie("token", stored.token, {
          path: "/",
          expires: new Date(stored.expiry),
          secure: isProduction,
          sameSite: "Lax",
        });

        setCookie("hasPopupBeenShown", true, {
          path: "/",
          expires: new Date(stored.expiry),
          secure: isProduction, // Required for HTTPS
          sameSite: "Lax", // Or "Strict" for more compatibility
        });
      } else {
        // expired -> cleanup
        localStorage.removeItem("authData");
      }
    }

    setLoading(false); // ✅ Now we stop the loading state
  }, [cookies, setCookie]);

  if (loading) return null; // Or a spinner while restoring

  const accessToken = isAuthenticated(cookies);
  if (!accessToken) return <Navigate to="/welcome" replace />;
  return children;
};

export default PrivateRoute;
