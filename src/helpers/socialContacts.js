import { isAuthenticated } from "./auth";

// For No Logged In User
export const getSocialContactsUsingWhiteListData = (whiteListId) => {
  const url = new URL(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/domain/get/social/contacts`
  );
  if (whiteListId) {
    url.searchParams.append("whiteListId", whiteListId);
  }

  return fetch(url.toString(), {
    method: "GET",
  }).then((response) => {
    return response.json();
  });
};

// For Logged In User
export const getSocialContacts = (cookies) => {
  const { token } = isAuthenticated(cookies);

  return fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/client/get/social/contacts`,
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
