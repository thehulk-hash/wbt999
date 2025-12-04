import { jwtDecode } from "jwt-decode";
import { io } from "socket.io-client";
import { disconnectSocket, getSocket } from "../utils/socketClient";

export const getWhiteListData = (baseUrl) => {
  return fetch(
    `${
      import.meta.env.VITE_SERVER_URL
    }/api/v1/getWhiteListData/?ClientUrl=${baseUrl}`,
    {
      method: "GET",
    }
  ).then((response) => {
    return response.json();
  });
};

export const getIpAddress = () => {
  return fetch(`${import.meta.env.VITE_SERVER_URL}/api/v1/fetchIpAddress`, {
    method: "GET",
  }).then((response) => {
    return response.json();
  });
};

export const Login = ({ loginId, password, IpAddress, hostUrl }) => {
  return fetch(`${import.meta.env.VITE_SERVER_URL}/api/v1/client/signin`, {
    method: "POST",
    headers: {
      Accept: "/", // Corrected Accept header
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ loginId, password, IpAddress, hostUrl }),
  }).then((response) => {
    return response.json();
  });
};

export const DemoIdLogin = ({ IpAddress, hostUrl }) => {
  return fetch(`${import.meta.env.VITE_SERVER_URL}/api/v1/demo/client/signin`, {
    method: "POST",
    headers: {
      Accept: "/", // Corrected Accept header
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ IpAddress, hostUrl }),
  }).then((response) => {
    return response.json();
  });
};

//Auto Register user
export const Register = ({
  loginId,
  password,
  hostUrl,
  countryCode,
  mobile,
}) => {
  return fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/auto/signup/createclient`,
    {
      method: "POST",
      headers: {
        Accept: "/",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        loginId,
        password,
        hostUrl,
        countryCode,
        mobile,
      }),
    }
  ).then((response) => {
    return response.json();
  });
};

export const getMyProfile = () => {
  const { token } = isAuthenticated();
  return fetch(`${import.meta.env.VITE_SERVER_URL}/user/myprofile`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((response) => {
    return response.json();
  });
};

export const updateProfile = async ({ formData }) => {
  const { token } = isAuthenticated();
  const response = await fetch(
    `${import.meta.env.VITE_SERVER_URL}/user/update`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );
  const data = await response.json();
  return data; // Don't forget to return the fetched data
};

export const updatePassword = async ({
  cookies,
  currentPassword,
  newPassword,
}) => {
  const { token } = isAuthenticated(cookies);
  const response = await fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/client/changeOwnPassword`,
    {
      method: "PATCH",
      headers: {
        Accept: "/", // Corrected Accept header
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ currentPassword, newPassword }),
    }
  );
  const data = await response.json();
  return data; // Don't forget to return the fetched data
};

export const signout = (userId, removeCookie, next) => {
  if (typeof window === "undefined") return;

  // 1. Clear auth-related storage
  removeCookie("token");
  removeCookie("hasPopupBeenShown");
  localStorage.removeItem("authData");

  // 2. Notify server about offline status (if socket exists)
  const socket = getSocket(userId);
  if (socket) {
    socket.emit("requestLoginBroadcast", {
      event: `leaveOldSignIn${userId}`,
      data: {
        success: true,
        message: "New Login Detected",
      },
    });

    // 3. Disconnect socket
    disconnectSocket();
  }

  // 4. Optional: Clear ALL cookies (extra security)
  document.cookie.split(";").forEach((cookie) => {
    const [name] = cookie.split("=");
    document.cookie = `${name}=;path=/;expires=Thu, 01 Jan 1970 00:00:00 UTC`;
  });

  // 5. Redirect / next action
  next();
};

// To remain signed in even browser automatically remove user details
export const authenticate = (data, next, setCookie) => {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && data?.token) {
      const cookieExpireTime = parseInt(
        import.meta.env.VITE_COOKIE_EXPIRE_TIME
      ); // Read the expiration time from env
      const expiresInCustomTime = new Date();
      expiresInCustomTime.setTime(
        expiresInCustomTime.getTime() + cookieExpireTime
      );

      const isProduction = window.location.protocol === "https:";

      setCookie("token", data?.token, {
        path: "/",
        expires: expiresInCustomTime,
        secure: isProduction, // Required for HTTPS
        sameSite: "Lax", // Or "Strict" for more compatibility
      });
      setCookie("hasPopupBeenShown", false, {
        path: "/",
        expires: expiresInCustomTime,
        secure: isProduction, // Required for HTTPS
        sameSite: "Lax", // Or "Strict" for more compatibility
      });

      // Save token + expiry in localStorage
      localStorage.setItem(
        "authData",
        JSON.stringify({
          token: data.token,
          expiry: expiresInCustomTime.getTime(), // same expiry as cookie
        })
      );

      next();
      resolve(); // let awaiter continue
    } else {
      resolve(); // fallback for SSR or safety
    }
  });
};

// check whether user is signed in or not
export const isAuthenticated = (cookies) => {
  if (typeof window == "undefined") {
    return false;
  }

  // If cookies.jwt exists and is not empty, return its parsed value
  if (cookies?.token) {
    return cookies;
  }
};

export const decodedTokenData = (cookies) => {
  if (typeof window == "undefined") {
    return false;
  }

  // If cookies.token exists and is not empty, return its parsed value
  if (cookies?.token && cookies?.token !== "undefined") {
    // Decode the token
    const decodedData = jwtDecode(cookies?.token);
    return decodedData;
  }
};
