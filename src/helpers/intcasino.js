import { isAuthenticated } from "./auth";

export const getIntCasinoGamesList = (
  cookies,
  gameTypes,
  size,
  page,
  sortBy
) => {
  const { token } = isAuthenticated(cookies);

  const url = new URL(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/client/int-casino/games-list`
  );

  // ADD QUERY PARAMETERS  --------------------------------
  // game list size return
  if (size) {
    url.searchParams.append("size", size);
  }

  // Game Types
  if (gameTypes) {
    url.searchParams.append("gameTypes", gameTypes);
  }

  // Sort By
  if (sortBy) {
    url.searchParams.append("sortBy", sortBy);
  }

  // page
  if (page) {
    url.searchParams.append("page", page);
  }

  // Include Fields
  url.searchParams.append("includeFields", "id,name,provider,images,category");

  return fetch(url.toString(), {
    method: "get",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((response) => {
    return response.json();
  });
};

export const getMostPopularIntCasinoGamesList = (
  cookies,
  size,
  nextPageLink
) => {
  const { token } = isAuthenticated(cookies);

  const url = new URL(
    `${
      import.meta.env.VITE_SERVER_URL
    }/api/v1/client/int-casino/most-popular/games-list`
  );

  // ADD QUERY PARAMETERS  --------------------------------
  // game list size return
  if (size) {
    url.searchParams.append("size", size);
  }

  // nextPageLink
  if (nextPageLink) {
    url.searchParams.append("nextPageLink", nextPageLink);
  }

  return fetch(url.toString(), {
    method: "get",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((response) => {
    return response.json();
  });
};

export const getSingleGameLaunchUrl = (cookies, gameId, userScreenType) => {
  const { token } = isAuthenticated(cookies);

  const url = new URL(
    `${
      import.meta.env.VITE_SERVER_URL
    }/api/v1/client/int-casino/games-list/game`
  );

  // ADD QUERY PARAMETERS

  // user screen-type
  if (userScreenType) {
    url.searchParams.append("userScreenType", userScreenType);
  }

  url.searchParams.append("gameId", gameId);

  return fetch(url.toString(), {
    method: "get",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((response) => {
    return response.json();
  });
};

export const getSearchBasedData = (cookies, searchTerm) => {
  const { token } = isAuthenticated(cookies);

  const url = new URL(
    `${
      import.meta.env.VITE_SERVER_URL
    }/api/v1/client/int-casino/search/from/games-list`
  );

  // ADD QUERY PARAMETERS

  // user screen-type
  if (searchTerm) {
    url.searchParams.append("gameName", searchTerm);
  }

  return fetch(url.toString(), {
    method: "get",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((response) => {
    return response.json();
  });
};
