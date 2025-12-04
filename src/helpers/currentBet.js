import { isAuthenticated } from "./auth";

export const getMyCurrentBets = ({ cookies, eventId }) => {
  const { token } = isAuthenticated(cookies);
  const url = new URL(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/getMyCurrentBets`
  );
  if (eventId) {
    url.searchParams.append("eventId", eventId);
  }

  return fetch(url.toString(), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((response) => {
    return response.json();
  });
};

export const getMyCurrentCasinoBets = ({ cookies, casinoGameName }) => {
  const { token } = isAuthenticated(cookies);

  const url = new URL(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/getMyCurrentCasinoBets`
  );
  if (casinoGameName) {
    url.searchParams.append("casinoGameName", casinoGameName);
  }

  return fetch(url.toString(), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((response) => {
    return response.json();
  });
};
