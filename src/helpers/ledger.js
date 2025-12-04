// import { isAuthenticated } from "./auth";

// // Get ledger details by event ID
// export const getLedgerDetails = (cookies, eventId) => {
//   const { token } = isAuthenticated(cookies);
//   return fetch(
//     `${
//       import.meta.env.VITE_SERVER_URL
//     }/api/v1/client/account/statement/ledger/details/${eventId}`,
//     {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     }
//   ).then((response) => {
//     return response.json();
//   });
// };

// // Get user's current/pending bets for an event
// export const getUserEventBets = (cookies, eventId) => {
//   const { token } = isAuthenticated(cookies);
//   return fetch(
//     `${
//       import.meta.env.VITE_SERVER_URL
//     }/api/v1/client/bets/event/${eventId}`,
//     {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     }
//   ).then((response) => {
//     return response.json();
//   });
// };

// // Get bet history for an event
// export const getBetHistory = (cookies, eventId) => {
//   const { token } = isAuthenticated(cookies);
//   return fetch(
//     `${
//       import.meta.env.VITE_SERVER_URL
//     }/api/v1/client/bets/history/${eventId}`,
//     {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     }
//   ).then((response) => {
//     return response.json();
//   });
// };

// // Get all bets summary for an event
// export const getEventBetsSummary = (cookies, eventId) => {
//   const { token } = isAuthenticated(cookies);
//   return fetch(
//     `${
//       import.meta.env.VITE_SERVER_URL
//     }/api/v1/client/bets/summary/${eventId}`,
//     {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     }
//   ).then((response) => {
//     return response.json();
//   });
// };

// // Get match odds bets for an event
// export const getMatchOddsBets = (cookies, eventId) => {
//   const { token } = isAuthenticated(cookies);
//   return fetch(
//     `${
//       import.meta.env.VITE_SERVER_URL
//     }/api/v1/client/bets/match-odds/${eventId}`,
//     {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     }
//   ).then((response) => {
//     return response.json();
//   });
// };

// // Get fancy bets for an event
// export const getFancyBets = (cookies, eventId) => {
//   const { token } = isAuthenticated(cookies);
//   return fetch(
//     `${
//       import.meta.env.VITE_SERVER_URL
//     }/api/v1/client/bets/fancy/${eventId}`,
//     {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     }
//   ).then((response) => {
//     return response.json();
//   });
// };

// // Get bookmaker bets for an event
// export const getBookmakerBets = (cookies, eventId) => {
//   const { token } = isAuthenticated(cookies);
//   return fetch(
//     `${
//       import.meta.env.VITE_SERVER_URL
//     }/api/v1/client/bets/bookmaker/${eventId}`,
//     {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     }
//   ).then((response) => {
//     return response.json();
//   });
// };

// // Get toss bets for an event
// export const getTossBets = (cookies, eventId) => {
//   const { token } = isAuthenticated(cookies);
//   return fetch(
//     `${
//       import.meta.env.VITE_SERVER_URL
//     }/api/v1/client/bets/toss/${eventId}`,
//     {
//       method: "GET",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     }
//   ).then((response) => {
//     return response.json();
//   });
// };