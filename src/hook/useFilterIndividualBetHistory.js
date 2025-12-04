import { useMemo } from "react";

const useFilterIndividualBetHistory = (
  CasinoBetHistory,
  individualResultData
) => {
  const filteredBetHistory = useMemo(() => {
    if (!CasinoBetHistory?.betsHistory || !individualResultData?.mid) {
      return [];
    }

    return CasinoBetHistory.betsHistory.filter(
      (v) => v?.currentBet?.mid === individualResultData.mid
    );
  }, [CasinoBetHistory, individualResultData]);

  return filteredBetHistory;
};

export default useFilterIndividualBetHistory;
