import React, { useState } from "react";
import { useCookies } from "react-cookie";

const AllRulesPopup = ({ showRulesPopup, setShowRulesPopup }) => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const [activeTab, setActiveTab] = useState(0);

  const sports = [
    "Football",
    "Horse Racing",
    "E Games",
    "Basketball",
    "MotoGP",
    "Chess",
    "Volleyball",
    "Ice Hockey",
    "Tennis",
    "Badminton",
    "Cycling",
    "Mixed Martial Arts",
    "Motorbikes",
    "Athletics",
    "Basketball 3X3",
    "Sumo",
    "Virtual sports",
    "Handball",
    "Cricket",
    "Politics",
    "Golf",
    "Motor Sports",
    "Baseball",
    "Rugby Union",
    "Rugby League",
    "Darts",
    "American Football",
    "Snooker",
    "Boxing",
    "Soccer",
    "Esports",
    "Greyhound Racing",
    "Kabaddi",
    "Boat Racing",
    "Esoccer",
    "Beach Volleyball",
    "Table Tennis",
    "Futsal",
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 0: // Football
        return (
          <>
            <div className="rules-content-title">bookmaker</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span>
                          If the match will not take place within 48 hours of
                          the original kick-off time bets will be void.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          If the selection is in a multiple bet or accumulator
                          any refund must be requested before kick-off of the
                          first leg of the multiple bet.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Please note that games which have their kick-off
                          altered well in advance to accommodate live TV, or to
                          ease fixture congestion will not be classed as
                          postponed.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          If a match is forfeited or a team is given a walkover
                          victory without the match having kicked off, then all
                          bets will be void. Any subsequently awarded scoreline
                          will not count for settlement purposes.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Where a confirmed postponed match features as part of
                          a multiple bet, the bet will stand on the remaining
                          selections in the multiple.
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rules-content-title">fancy</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Tournament Total Goals, Team Total Goals goals. scored
                          in 90 minutes or in extra-time will count.Goals scored
                          in penalty shootouts do not count.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Tournament Corners - Only corners taken in 90 minutes
                          count.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Tournament Penalties Missed/Converted - Penalties
                          taken in 90 minutes, extra-time and penalty shootouts
                          all count. If a penalty has to be re-taken the
                          previous disallowed penalty(ies) do not count.
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span>
                          Match Odds :- All bets apply to the relevant full
                          'regular time' period including stoppage time. Any
                          extra-time and/or penalty shoot-out is not included.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Under_Over Goals :- In the event of a match starting
                          but not being completed, all bets will be void, unless
                          the specific market outcome is already determined.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          1st Period Winner :- Bets will be void if the match is
                          abandoned before half-time.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Next Goal :- Own goals count to the side credited with
                          the goal.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Draw No Bet :- Predict which team will be the winner.
                          In case of a draw, all bets will be void. If a game is
                          abandoned, bets will be void.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Both Teams to Score :- Predict whether both teams will
                          score at least one goal in the game. Own goals count
                          towards the team credited with the goal. If a game is
                          abandoned, bets will be void, unless the outcome of
                          these bets is already determined.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Corners :- Predict which team will take the
                          named corner in the game. If this specific corner is
                          not taken in the game, bets will be void.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Goals Odd/Even :- Any match resulting in 0-0 will be
                          settled on an even number of goals. For Team Odd/Even
                          markets, if the specified team does not score then we
                          will settle on an even number of goals. In the event
                          of an abandoned match then bets for that match will be
                          void.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          1X2 Corners :- Predict which team will get more
                          corners in a match. Awarded, but not taken corners
                          will not count for settlement purposes.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Under/Over Card in Match (Number of cards) :- Predict
                          the number of the cards which will be shown in a
                          match.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          HT/FT :- Bets will be void if the match is abandoned.
                          Extra-time and penalty shootouts do not count.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          First Half Under/Over Goals :- How many goals will be
                          scored in this first half of this match? All bets
                          apply to Full Time according to the match officials,
                          plus any stoppage time. Extra-time/penalty shoot-outs
                          are not included.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Penalty Taken? :- Will a penalty be awarded and taken
                          during this match? All bets apply to Full Time
                          according to the match officials, plus any stoppage
                          time. Extra-time/penalty shoot-outs are not included.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Correct Score :- Predict the score of this match. This
                          market will not be partially settled during the
                          fixture and will be fully settled at full time.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Corners Number/Odds :- How many corners will be taken
                          in the match? Only corners that are taken will be
                          counted.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Team_A/B +1/2/3 :- Who will win this match with the
                          stated handicap applied? All bets apply to Full Time
                          according to the match officials, plus any stoppage
                          time. Extra-time/penalty shoot-outs are not included.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          "In the event of a technical error or any unforeseen
                          circumstance that leads to the suspension of the
                          Provider's side of any market (Match_Odds,Over/Under,
                          etc.) during a sporting event, and the market does not
                          resume, the outcome will be settled based on the
                          current result (win/loss) at the time of suspension.
                          All bets placed prior to suspension will remain valid
                          and will be settled accordingly. The company assumes
                          no responsibility or liability for such interruptions
                          or outcomes."
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 1: // Horse Racing
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">1.General</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          All individual race markets will be determined
                          according to the official result at the time of the
                          'weigh-in' announcement (or equivalent). Subsequent
                          disqualifications, appeals or amendments to the result
                          will be disregarded.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          If a race is abandoned or otherwise declared void, or
                          in the event of a walkover, all bets on that race will
                          be void.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          If the scheduled venue is changed after the market has
                          been loaded by us, all bets will be void.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Where a race does not take part on its scheduled day,
                          all bets will be void.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          If a scheduled surface type is changed (e.g. turf to
                          dirt) all bets will stand.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">2.Non-Runner Rule</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Our's non-runner rule relates to the adjustment of
                          odds on bets already matched when a horse in a race is
                          declared a non-runner.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Any horse listed when the relevant market is loaded
                          which does not subsequently come under starter's
                          orders is deemed to be a non-runner.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          When the market is loaded each horse is given a
                          'reduction factor', based on a forecast price, which
                          is expressed as a percentage.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          For Australian racing, reduction factors may be
                          updated periodically at the discretion of Us based on
                          trading in the market, but after approximately five
                          minutes from the scheduled off time of a given race
                          they will be updated only in exceptional
                          circumstances.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Reductions will be made to both win and place markets
                          but applied differently, and horses will have a
                          different reduction factor for each market.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          As soon as We becomes aware that a horse is an
                          official non-runner or a highly likely non-runner,
                          following a statement to the press from connections,
                          the following will happen:
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          All matched bets on that horse will be void and the
                          horse will be removed from the market.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          In the win market: if the reduction factor of the
                          non-runner is 2.5% or greater, the traded price of all
                          the matched bets on the remaining horses will be
                          reduced by an amount equal to the non-runner's final
                          reduction factor and all the unmatched offers to lay
                          will be cancelled.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          In the place market the reduction factor of all
                          non-runners will be applied (even if less than 2.5%)
                          and the potential winnings in relation to matched bets
                          on the remaining horses will be reduced by an amount
                          equal to the non-runner's final reduction factor.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          All the reduction factors on the remaining horses will
                          be adjusted to reflect their improved chance of
                          winning.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Reduction factors are not applied to bets which are
                          struck in-play.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          In the event of a non-runner being removed from a race
                          in error or following incorrect information regarding
                          a runner's participation, we will reinstate both the
                          runner and all previously matched bets associated with
                          that runner.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Any non-runners will be removed from the relevant
                          markets in the order in which they are brought to
                          Our's attention.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          If a runner is not included in a market because of an
                          error or because of incorrect information regarding a
                          runner's participation, We reserve the right to
                          introduce the missing runner into the market at any
                          time prior to settlement.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          3.How the Reductions are applied for Exchange markets
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          In the win market, reductions will be made on the
                          traded price.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          In the EW Market, reductions will be made on the
                          traded win price.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          In the place market, reductions will be made to the
                          potential winnings on the bet only, and not the traded
                          price.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          The traded price may be further reduced if any other
                          horse(s) is subsequently declared a non-runner,
                          however odds cannot be reduced below 1.01.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Reserves: A reserve runner may appear in the relevant
                          markets but will have a non-applicable reduction
                          factor until we are received confirmation that it is a
                          confirmed runner.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">4.Additional rules</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Card numbers are posted as a guide only: bets are
                          placed on a named horse.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>Horses will not be coupled.</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Where any horse(s) runs for purse money only it is
                          deemed a non-runner for betting purposes.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 2: // E Games
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          In the event of a match starting but not being
                          completed, then all bets will be void.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 3: //basketball
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="">
                          Match Odds :- Predict which team will be the winner.
                          There must be 5 minutes or less of scheduled game time
                          left for bets to have action.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Quarter Winner :- The quarter must be completed for
                          bets to have action, unless settlement of bets is
                          already determined.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          1st Half Winner / 2nd Half Winner :- The first half
                          must be completed for first half bets to stand. If a
                          game is postponed or cancelled after the start, for
                          game and second half bets there must be 5 minutes or
                          less remaining for bets to have action, unless
                          settlement of bets is already determined. (Including
                          Overtime if played.)
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Highest Scoring Half :- Predict in which half most
                          points will be scored. OT is not included in 2nd Half.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 4: //MOTO
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 5: //chess
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      case 6: //vollyball
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Match odds :- Predict which team will be the winner.
                          Bets will be void if the match is not completed.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Set Winner:- In the event of the set not being
                          completed bets will be void. Exceptions are made for
                          bets on sets which are already over, in this case the
                          bets will be settled.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 7: //iice hokey
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="">
                          Match Odds Including overtime/shootouts :- Predict the
                          winner of the match including overtime and penalties.
                          The game must be completed for bets to have action.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Period Winner :- Predict the winner of the relevant
                          period. The relevant period must be completed for bets
                          to have action, unless the specific market outcome is
                          already determined.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Highest Scoring Period:- If 2 or more periods have the
                          same score Tie will be settled as the winner. (exclude
                          overtime/shootouts for settlement purposes)
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 8: //tennis
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          “In the event of a technical error or any unforeseen
                          circumstance that leads to the suspension of the
                          Provider’s side of any market (Match_Odds,Over/Under,
                          Game Winner, Point Winner, etc.) during a sporting
                          event, and the market does not resume, the outcome
                          will be settled based on the current result (win/loss)
                          at the time of suspension. All bets placed prior to
                          suspension will remain valid and will be settled
                          accordingly. The company assumes no responsibility or
                          liability for such interruptions or outcomes.”
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Match Odds :-If 1st set has been not completed at the
                          time of the retirement or disqualification, then all
                          bets relating to that individual match will be
                          void.after completion of 1st set in case of retirement
                          the opponent player will be given the winner for match
                          winner bets.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Game Winner :- Predict which player will win the
                          stated game. The nominated game will be featured in
                          the name of the bet type, for example: 2ndset – 7 th
                          game – Winner. If a game is not completed for any
                          reason, bets on it will be void. Tie break points will
                          not be counted for this bet type. unless the specific
                          market outcome is already determined.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Under / Over Games :- Finished set stand, the
                          unfinished set can be played to its natural conclusion
                          and settled as in the example: Example: A set is
                          abandoned at 4-4 I win if I placed a bet on Over 9.5
                          (since any natural conclusion to the set would have at
                          least 10 games); I lost the bet if I placed a bet on
                          Under 9.5 (since any natural conclusion to the set
                          would have at least 10 games); I get my stake back if
                          I placed a bet on O/U 10.5 (it is undecided, the set
                          could have ended 6-4).
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 9: //badmin
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Match_Odds:-Predict which player will win the match.
                          In the event of any of the named players in a match
                          changing before the match starts then all bets are
                          void. In the event of a match starting but not being
                          completed, then all bets will be void.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Set Winner:-The Set must be completed for bets to
                          stand, unless the specific market outcome is already
                          determined.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 10: //cycling
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 11: //arts
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 12: //motbike
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      case 13: //atheletic
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 14: //basketball3
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 15: //sumo
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 16: //ss
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.{" "}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      case 17:
        return (
          <>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Match Odds:- Predict which team will be the winner.
                          Bets will be void if the match is not completed.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Next Goal:- Predict which team will score the X-th
                          goal.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Highest Scoring Half:- Predict which half will have
                          the most goals scored (1st, 2nd or Draw). Bet will be
                          settled on regulation time only and exclude overtime
                          if played:
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="">
                          Halftime/Fulltime:- Predict the result of a match at
                          halftime and at the end of regular time. If a game is
                          abandoned, bets will be void. Example: If you choose
                          1/X, you bet on the home team to lead in the first
                          half and the match to end in a draw. Extra time
                          doesn’t count.
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      case 18: // Cricket
        return (
          <>
            <div className="rules-content-title">bookmaker</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          1. Due to any reason any team will be getting
                          advantage or disadvantage we are not concerned.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          2. We will simply compare both teams 25 overs score
                          higher score team will be declared winner in ODI (If
                          both teams same score means, low wickets team will be
                          declared winner. In case, both teams same score & same
                          wickets means highest boundaries team will be declared
                          winner.If all same then will be declared No result)
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          3. We will simply compare both teams 10 overs higher
                          score team will be declared winner in T20 matches (If
                          both teams same score means, low wickets team will be
                          declared winner. In case, both teams same score & same
                          wickets means highest boundaries team will be declared
                          winner.If all same then will be declared No result)
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          4. Any query about the result or rates should be
                          contacted within 7 days of the specific event, the
                          same will not be considered valid post 7 days from the
                          event.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          5. Company reserves the right to suspend/void any
                          id/bets if the same is found to be illegitimate. For
                          example incase of vpn/robot-use/multiple entry from
                          same IP/ multiple bets at the same time (Punching) and
                          others. Note : only winning bets will be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          6. In case, company will find Ground bets, Group
                          betting, Punching bets, Multiple entries with same IP
                          or any fraud or unusual activities are detected then
                          Company will be void winning bets and charge penalty
                          of 2X (Two times) from winning amount.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          7. If two team ends up with equal points, then result
                          will be given based on the official point table
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          8. Super Over Bookmaker: If the scores are level at
                          the end of both innings in the Super Over, the same
                          market will continue into subsequent Super Overs until
                          a winner is declared. (This rule applicable from 19th
                          July 2025)
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          9. In case technical error or any circumstances any
                          bookmaker is suspended and does not resume result will
                          be given all previous bets will be valid (based on
                          haar/jeet).
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rules-content-title">fancy</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          1. All fancy bets will be validated when match has
                          been tied.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          2. All advance fancy will be suspended before toss or
                          weather condition. All advance fancy will be voided if
                          over reduced before match start.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          3. In case customer make bets in wrong fancy we are
                          not liable to delete. No changes will be made and bets
                          will be consider as confirm bet.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          4. Due to any technical error market is open and
                          result has came all bets after result will be deleted.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          5. Manual bets are not accepted in our exchange.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          6. Our exchange will provide 5 second delay in our TV.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          7. Company reserves the right to suspend/void any
                          id/bets if the same is found to be illegitimate. For
                          example incase of VPN/robot-use/multiple entry from
                          same IP and others. Note : only winning bets will be
                          voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          8. Once our exchange give username and password it is
                          your responsibility to change a password.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          9. Penalty runs will be counted in all fancy. (This
                          rule applicable from 20th March 2024)
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          10. Warning:- live scores and other data on this site
                          is sourced from third party feeds and may be subject
                          to time delays and/or be inaccurate. If you rely on
                          this data to place bets, you do so at your own risk.
                          Our exchange does not accept responsibility for loss
                          suffered as a result of reliance on this data.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          11. Traders will be block the user ID if find any
                          misinterpret activities, No queries accept regarding.
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rules-content-title">match</div>
            <div className="rules-content-desc">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>
                        <span className="text-danger">
                          If IPL fixture of 74 matches gets reduced due to any
                          reason, then all the special fancies will be voided
                          (Match abandoned due to rain/bad light will not be
                          considered in this)
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          At any situation if result is given for any particular
                          event based on the rates given for the same, then the
                          particular result will be considered valid, similarly
                          if the tournament gets canceled due to any reason the
                          previously given result will be considered valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Run out:- Average 1 Run out will be given in
                          case match abandoned or over reduced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Duckouts in IPL : Average 1 Duckout will be
                          given in case match abandoned or over reduced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total 50+ Partnerships - Average 2 Fifty plus
                          Partnerships will be given in case match abandoned or
                          over reduced. 50 and 50 Above Partnerships All Counted
                          in this.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Highest Scoring Over Runs in IPL: Total of Every
                          Match Highest Scoring Over Runs. Average 20 Runs will
                          be given in case match abandoned or over reduced.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Runs Scored in IPL : Total Runs Scored in Full
                          Tournament. Average 350 Runs will be Counted in case
                          match abandoned or over reduced. Both Innings Counted.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total match 1st over run:- Average 6 runs will be
                          given if total 20 overs is not played, only 1st
                          innings will be considered as valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Highest innings run - Only first innings is valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Lowest innings run - Only first innings is valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total 1st 6 over run:- Average 46 runs will be given
                          if total 20 overs is not played, This event is valid
                          only for the 1st innings
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Fours - Average 25 fours will be given in case
                          match abandoned or over reduced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Sixes - Average 10 sixes will be given in case
                          match abandoned or over reduced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Wickets - Average will 12 Wickets be given in
                          case match abandoned or over reduced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Wides - Average 8 wides will be given in case
                          match abandoned or over reduced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Extras - Average 14 extras will be given in case
                          match abandoned or over reduced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          Total Fifties - Average 2 fifties will be given in
                          case match abandoned or over reduced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          All events related to bowler are valid only for the
                          league stages, both the innings will be considered as
                          valid. A minimum of 32 overs has to be bowled else the
                          same will be voided. If the mentioned bowler has
                          bowled one legal delivery then it will be considered
                          as 1 over even if the over is not completed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          All events based on ground are decided based on the
                          initial fixture, in case of any changes in the venue
                          between the series. Then average will be given based
                          on the initial fixture for the number of games
                          reduced, Similarly if any match is added newly to the
                          venue will not be considered
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Average for wickets taken will be given in case match
                          abandoned or over reduced or the player has not bowled
                          single legal delivery before the over got reduced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Fancy based on all individual teams/players/ground are
                          valid only for league stage
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Management decision will be final
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="text-danger">
                          Company reserves the right to suspend/void any id/bets
                          if the same is found to be illegitimate. For example
                          incase of VPN/robot-use/multiple entry from same or
                          different IP and others. Note : only winning bets will
                          be voided.
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span>
                          for live streaming and animation :- Although the
                          current score, time elapsed, video and other data
                          provided on this site is sourced from "live" feeds
                          provided by third parties, you should be aware that
                          this data may be subject to a time delay and/or be
                          inaccurate. Please also be aware that other customers
                          may have access to data that is faster and/or more
                          accurate than the data shown on the site. If you rely
                          on this data to place bets, you do so entirely at your
                          own risk. provides this data AS IS with no warranty as
                          to the accuracy, completeness or timeliness of such
                          data and accepts no responsibility for any loss
                          (direct or indirect) suffered by you as a result of
                          your reliance on it.
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      default:
        return <div className="rules-content-title">match</div>;
    }
  };

  if (!showRulesPopup) return null;

  return (
    <>
      {/* <div className="fade modal-backdrop show"></div> */}
      <div
        role="dialog"
        aria-modal="true"
        className="fade rules-modal modal show"
        tabIndex={-1}
        style={{ display: "block", paddingLeft: 15 }}
      >
        <div className="modal-dialog modal-xl">
          <div className="modal-content">
            <div className="modal-header">
              <div className="modal-title h4">Rules</div>
              <div className="rules-langualge">
                <div className="dropdown">
                  <button
                    type="button"
                    id="lang-dropdown"
                    aria-expanded="false"
                    className="dropdown-toggle btn"
                  >
                    <img
                      src="https://g1ver.sprintstaticdata.com/v76/static/front/img/flags/flag_english.png"
                      alt="English"
                    />
                    English
                  </button>
                </div>
              </div>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => setShowRulesPopup(false)}
              ></button>
            </div>
            <div className="modal-body">
              <div className="rules-left-sidebar">
                <div className="nav nav-pills" role="tablist">
                  {sports.map((sport, index) => (
                    <div className="nav-item" key={index}>
                      <a
                        role="tab"
                        data-rr-ui-event-key={index}
                        id={`tules-tabs-tab-${index}`}
                        aria-controls={`tules-tabs-tabpane-${index}`}
                        aria-selected={activeTab === index}
                        className={`nav-link ${
                          activeTab === index ? "active" : ""
                        }`}
                        tabIndex={activeTab === index ? 0 : -1}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveTab(index);
                        }}
                      >
                        {sport}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rules-content">
                <div className="tab-content">
                  <div
                    role="tabpanel"
                    id={`tules-tabs-tabpane-${activeTab}`}
                    aria-labelledby={`tules-tabs-tab-${activeTab}`}
                    className="fade tab-pane active show"
                  >
                    {renderContent()}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-danger"
                onClick={() => setShowRulesPopup(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AllRulesPopup;
