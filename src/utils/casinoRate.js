export const calculateCasinoRate = (rate) => {
  const rateMultiplier = 0.01;
  // console.log(rate, "rate inside casino rate helper");
  const adjustedRate = rate * rateMultiplier;
  const finalRate = adjustedRate + 1;
  if (rate == 0) {
    return 0;
  } else {
    return finalRate.toFixed(2);
  }
};
