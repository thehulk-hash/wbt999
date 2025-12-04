import { isAuthenticated } from "./auth";

export const getAllWithdrawlAccounts = (cookies) => {
  const { token } = isAuthenticated(cookies);
  return fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/client/withdrawlaccount/getall`,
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

export const createWithdrawlAccount = ({ cookies, withdrawAccountForm }) => {
  const { token } = isAuthenticated(cookies);
  return fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/client/createWithdrawlAccount`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: withdrawAccountForm,
    }
  ).then((response) => {
    return response.json();
  });
};

export const deleteWithdrawAccount = ({ cookies, WithdrawMethodId }) => {
  const { token } = isAuthenticated(cookies);
  return fetch(
    `${
      import.meta.env.VITE_SERVER_URL
    }/api/v1/client/deletewithdrawlaccount/${WithdrawMethodId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  ).then((response) => {
    return response.json();
  });
};
