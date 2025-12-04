import { isAuthenticated } from "./auth";

export const getSportResult = ({
  cookies,
  eventId,
  oddType,
  sportType,
  sid,
}) => {
  const { token } = isAuthenticated(cookies);
  return fetch(
    `${
      import.meta.env.VITE_SERVER_URL
    }/api/v1/getSportResult?sportType=${sportType}&oddType=${oddType}&eventId=${eventId}&sid=${sid}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  ).then((response) => {
    return response.json();
  });
};

// MY CURRENT CASINO BETS API
export const getMyCasinoResults = (cookies) => {
  const { token } = isAuthenticated(cookies);
  return fetch(`${import.meta.env.VITE_SERVER_URL}/api/v1/processMyCasinoResults`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((response) => {
    return response.json();
  });
};
