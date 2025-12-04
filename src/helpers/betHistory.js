import { isAuthenticated } from "./auth";

export const getMyCasinoBetHistory = ({
  cookies,
  casinoGameName,
  mid,
  startDate,
  endDate,
}) => {
  // console.log(cookies,casinoGameName)
  const { token } = isAuthenticated(cookies);

  const url = new URL(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/client/getCasinoBetHistory`
  );

  if (startDate) {
    url.searchParams.append("startDate", startDate);
  }
  if (endDate) {
    url.searchParams.append("endDate", endDate);
  }
  if (casinoGameName) {
    url.searchParams.append("casinoGameName", casinoGameName);
  }
  if (mid) {
    url.searchParams.append("mid", mid);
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

export const getMyQtGamesBetHistory = ({
  cookies,
  gameId,
  startDate,
  endDate,
}) => {
  console.log(cookies,casinoGameName)
  const { token } = isAuthenticated(cookies);

  const url = new URL(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/client/getQtGamesBetHistory`
  );

  if (startDate) {
    url.searchParams.append("startDate", startDate);
  }
  if (endDate) {
    url.searchParams.append("endDate", endDate);
  }
  if (gameId) {
    url.searchParams.append("gameId", gameId);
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

export const getMySportBetHistory = ({
  cookies,
  sportType,
  eventId,
  startDate,
  endDate,
}) => {
  const { token } = isAuthenticated(cookies);

  const url = new URL(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/client/getSportBetHistory`
  );
  if (startDate) {
    url.searchParams.append("startDate", startDate);
  }
  if (endDate) {
    url.searchParams.append("endDate", endDate);
  }
  if (sportType) {
    url.searchParams.append("sportType", sportType);
  }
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
