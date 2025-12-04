import { isAuthenticated } from "./auth";

export const getMyDepositRequests = (cookies) => {
  const { token } = isAuthenticated(cookies);
  return fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/getmydepositrequest`,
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

export const sendDepositRequest = ({ cookies, formdata }) => {
  const { token } = isAuthenticated(cookies);
  return fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/createdepositrequest`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "*/*",
      },
      body: formdata,
    }
  ).then((response) => {
    return response.json();
  });
};

export const getMyWithdrawRequests = (cookies) => {
  const { token } = isAuthenticated(cookies);
  return fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/getmywithdrawrequest`,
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

export const sendWithdrawRequest = ({
  cookies,
  amount,
  IpAddress,
  WithdrawMethodId,
}) => {
  const { token } = isAuthenticated(cookies);
  return fetch(
    `${import.meta.env.VITE_SERVER_URL}/api/v1/createwithdrawrequest`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "*/*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount, IpAddress, WithdrawMethodId }),
    }
  ).then((response) => {
    return response.json();
  });
};
