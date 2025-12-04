import { isAuthenticated } from "./auth";

export const getOpeningBanner = (cookies) => {
  const { token } = isAuthenticated(cookies);

  return fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/banner/assigned/getall`,
    {
      method: "get",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  ).then((response) => {
    return response.json();
  });
};
