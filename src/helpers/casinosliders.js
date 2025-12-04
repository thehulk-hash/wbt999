import { isAuthenticated } from "./auth";

export const getAllCasinoSliders = (cookies) => {
  const { token } = isAuthenticated(cookies);

  return fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/slider/assigned/getall`,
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
