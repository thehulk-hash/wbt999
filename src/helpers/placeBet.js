import { isAuthenticated } from "./auth";
import { encryptHybrid } from "./encryptDecrypt";

export const placeSportBet = async ({
  cookies,
  betData,
  Balance,
  Exposure,
}) => {
  const { token } = isAuthenticated(cookies);
  const encrypted = await encryptHybrid({ betData });

  return fetch(`${import.meta.env.VITE_SERVER_URL}/api/v1/placeBet`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(encrypted),
  }).then((res) => res.json());
};

export const placeCasinoBet = async ({
  cookies,
  betData,
  Balance,
  Exposure,
}) => {
  const { token } = isAuthenticated(cookies);
  const encrypted = await encryptHybrid({ betData });

  return fetch(`${import.meta.env.VITE_SERVER_URL}/api/v1/placecasinoBet`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "*/*",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(encrypted),
  }).then((response) => {
    return response.json();
  });
};
