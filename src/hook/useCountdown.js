import { useState, useEffect } from "react";

const useCountdown = (initialDuration, onCountdownEnd) => {
  const [remainingTime, setRemainingTime] = useState(initialDuration);
  const [endTime, setEndTime] = useState(
    new Date().getTime() + (initialDuration) * 1000
  );

  useEffect(() => {
    setRemainingTime(Number(initialDuration));
    setEndTime(new Date().getTime() + Number(initialDuration) * 1000);
  }, [initialDuration]);

  useEffect(() => {
    if (typeof remainingTime !== "number" || isNaN(remainingTime)) {
      console.error("Invalid remaining time state in useCountdown");
      return;
    }

    const timer = setInterval(() => {
      setRemainingTime((prevTime) => {
        if (prevTime > 0) {
          return prevTime - 1;
        } else {
          clearInterval(timer);
          if (onCountdownEnd) {
            onCountdownEnd();
          }
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onCountdownEnd, remainingTime]);

  return { remainingTime, endTime };
};

export default useCountdown;
