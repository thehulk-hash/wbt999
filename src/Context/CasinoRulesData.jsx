import React from "react";
export const Lucky7_ARulesData = {
  eventName: "lucky7",
  title: "Lucky 7 - A Rules",
  content: (
    <div>
      <div className="rules-section">
        <ul className="pl-4 pr-4 list-style">
          <li>
            Lucky 7 is a 8 deck playing cards game, total 8 * 52 = 416 cards.
          </li>
          <li>If the card is from ACE to 6, LOW Wins.</li>
          <li>If the card is from 8 to KING, HIGH Wins.</li>
          <li>
            If the card is 7, bets on high and low will lose 50% of the bet
            amount.
          </li>
        </ul>
        <div>
          <b className="rules-sub-highlight">LOW:</b>
          1,2,3,4,5,6 | <b className="rules-sub-highlight">HIGH:</b>
          8,9,10,J,Q,K
        </div>
        <div>Payout:2.0</div>
        <br />
        <div>
          <b className="rules-sub-highlight">EVEN:</b>
          2,4,6,8,10,Q
        </div>
        <div>Payout:2.10</div>
        <br />
        <div>
          <b className="rules-sub-highlight">ODD:</b>1,3,5,7,9,J,K
        </div>
        <div>Payout:1.79</div>
        <br />
        <div>
          <b className="rules-sub-highlight">RED:</b>
        </div>
        <div>Payout:1.95</div>
        <br />
        <div>
          <b className="rules-sub-highlight">BLACK:</b>
        </div>
        <div>Payout:1.95</div>
        <br />
        <b className="rules-sub-highlight">CARDS:</b>
        1,2,3,4,5,6,7,8,9,10,J,Q,K
        <div>PAYOUT: 12.0</div>
      </div>
    </div>
  ),
};
export const Lucky7_BRulesData = {
  eventName: "luckyeu",
  title: "Lucky 7 - B Rules",
  content: Lucky7_ARulesData.content,
};
export const CasinoWarRulesData = {
  eventName: "war",
  title: "Casino War Rules",
  content: (
    <div>
      <div className="rules-section">
        <div>
          <img
            src="https://sitethemedata.com/v3/static/front/img/casino-rules/war.jpg"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  ),
};
export const Poker1DayRulesData = {
  eventName: "poker",
  title: "Poker 1-Day Rules",
  content: (
    <div>
      <div className="rules-section">
        <div>
          <img
            src="https://sitethemedata.com/v3/static/front/img/casino-rules/poker6.jpg"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  ),
};
export const Poker2020RulesData = {
  eventName: "poker20",
  title: "20-20 Poker Rules",
  content: (
    <div>
      <div className="rules-section">
        <div>
          <img
            src="https://sitethemedata.com/v3/static/front/img/casino-rules/poker6.jpg"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  ),
};
export const DragonTiger2020RulesData = {
  eventName: "dt20",
  title: "20-20 Dragon Tiger Rules",
  content: (
    <div>
      <div className="rules-section">
        <div>
          <img
            src="https://sitethemedata.com/v3/static/front/img/casino-rules/dt202.jpg"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  ),
};
export const dtl20 = {
  eventName: "dtl20",
  title: "20-20 DTL Rules",
  content: (
    <>
      <div>
        <div class="rules-section">
          <ul class="pl-4 pr-4 list-style">
            <li>
              20-20 DTL(Dragon Tiger Lion) is a 52 playing cards game, In DTL
              game 3 hands are dealt: for each 3 player. The player will bets
              which will win.{" "}
            </li>
            <li>
              The ranking of cards is, from lowest to highest: Ace, 2, 3, 4, 5,
              6, 7,8, 9, 10, Jack, Queen and King when Ace is “1” and King is
              “13”.
            </li>
            <li>
              On same card with different suit, Winner will be declare based on
              below winning suit sequence.
              <p></p>
              <div class="cards-box">
                <span class="card-character black-card ml-1">1</span>
                <span>1st</span>
              </div>
              <p></p>
              <p></p>
              <div class="cards-box">
                <span class="card-character red-card ml-1">1</span>
                <span>2nd</span>
              </div>
              <p></p>
              <p></p>
              <div class="cards-box">
                <span class="card-character black-card ml-1">1</span>
                <span>3rd</span>
              </div>
              <p></p>
              <p></p>
              <div class="cards-box">
                <span class="card-character red-card ml-1">1</span>
                <span>4th</span>
              </div>
              <p></p>
            </li>
          </ul>
        </div>
      </div>
    </>
  ),
};
export const teen33 = {
  eventName: "teen33",
  title: "Instant Teen Patti 3.0",
  content: (
    <>
      <div class="rules-section">
        <ul class="pl-4 pr-4 list-style">
          <li>
            Instant Teenpatti-3.0 is a shorter version of Indian origin game
            teenpatti.
          </li>
          <li>
            This game is played with a regular 52 cards deck between player A
            and Player B.
          </li>
          <li>
            In Instant Teenpatti 3.0 all three cards of Player A and first two
            cards of Player B will be pre-defined for all the games. These five
            cards will be permanently placed on the table
          </li>
        </ul>
      </div>

      <div class="rules-section">
        <h6 class="rules-highlight">3 Pre-defined cards of Player A :</h6>
        <ul class="pl-4 pr-4 list-style">
          <li>9 of Clubs</li>
          <li>8 of Hearts</li>
          <li>6 of Spades</li>
        </ul>
      </div>

      <div class="rules-section">
        <h6 class="rules-highlight">2 Pre-defined cards of Player B:</h6>
        <ul class="pl-4 pr-4 list-style">
          <li>9 of Diamonds</li>
          <li>5 of Clubs</li>
          <li>So now the game will begin with the remaining 47 cards</li>
          <li>(52-5 pre-defined cards = 47)</li>
          <li>
            Instant Teenpatti-3.0 is a one card game. One card will be dealt to
            Player B that will be the third and last card of player B which will
            decide the result of the game. Hence that particular game will be
            over.
          </li>
          <li>
            Now always the last drawn card of player B will be removed and kept
            aside. Thereafter a new game will commence for the remaining 46
            cards then the same process will continue till both the player have
            winning chances or otherwise upto 35 cards or so.
          </li>
          <li>
            The objective of the game is to make the best three card hands as
            per the hand rankings and therefor win.
          </li>
        </ul>
      </div>

      <div class="rules-section">
        <h6 class="rules-highlight">
          Rankings of cards hands from Highest to lowest:
        </h6>
        <ul class="pl-4 pr-4 list-style">
          <li>1. Straight Flush (Pure Sequence)</li>
          <li>2. Trail (Three of a kind)</li>
          <li>3. Straight (Sequence)</li>
          <li>4. Flush (Color)</li>
          <li>5. Pair (Two of kind)</li>
          <li>6. High Card</li>
        </ul>
      </div>
      <div>You have betting options of Back and Lay.</div>
    </>
  ),
};
export const teen1 = {
  eventName: "teen1",
  title: "1 CARD ONE-DAY Rules",
  content: (
    <div className="modal-content">
      <div className="rules-section">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Cards Deck</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>6(SPADE) 6(HEART) 6(CLUB) 6(DIAMOND)</td>
                <td>6 POINT</td>
              </tr>
              <tr>
                <td>7(SPADE) 7(HEART) 7(CLUB) 7(DIAMOND)</td>
                <td>7 POINT</td>
              </tr>
              <tr>
                <td>8(SPADE) 8(HEART) 8(CLUB) 8(DIAMOND)</td>
                <td>8 POINT</td>
              </tr>
              <tr>
                <td>9(SPADE) 9(HEART) 9(CLUB) 9(DIAMOND)</td>
                <td>9 POINT</td>
              </tr>
              <tr>
                <td>10(SPADE) 10(HEART) 10(CLUB) 10(DIAMOND)</td>
                <td>10 POINT</td>
              </tr>
              <tr>
                <td>J(SPADE) J(HEART) J(CLUB) J(DIAMOND)</td>
                <td>11 POINT</td>
              </tr>
              <tr>
                <td>Q(SPADE) Q(HEART) Q(CLUB) Q(DIAMOND)</td>
                <td>12 POINT</td>
              </tr>
              <tr>
                <td>K(SPADE) K(HEART) K(CLUB) K(DIAMOND)</td>
                <td>13 POINT</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="pl-4 pr-4 list-style">
          <li>
            This is a value card game &amp; Winning result will count on Highest
            cards total.
          </li>
          <li>
            There are total 4 players, every player have default prefix points.
            Default points will be consider as following table.
          </li>
        </ul>
        <h6 className="rules-highlight">Playing Game Rules:</h6>
        <div className="table-responsive">
          <table className="table">
            <tbody>
              <tr>
                <td>
                  <div>
                    <b>PLAYER 8</b>
                  </div>
                  <div>8 Point</div>
                </td>
                <td>
                  <div>
                    <b>PLAYER 9</b>
                  </div>
                  <div>9 Point</div>
                </td>
                <td>
                  <div>
                    <b>PLAYER 10</b>
                  </div>
                  <div>10 Point</div>
                </td>
                <td>
                  <div>
                    <b>PLAYER 11</b>
                  </div>
                  <div>11 Point</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="pl-4 pr-4 list-style">
          <li>
            In game, every player has to count sum of default points and their
            ownopened card's point.
          </li>
          <li>
            If in first level, the sum is same with more than one player, then
            thatwill be tie and winner tied players go for next level.
          </li>
          <li>
            This sum will go and go upto Single Player Highest Sum of Point.
          </li>
          <li>At last Highest Point Cards's Player declare as a Winner.</li>
        </ul>
      </div>
    </div>
  ),
};
export const baccarat = {
  eventName: "baccarat",
  title: "Baccarat",
  content: (
   <div className="modal-content">
  <div className="modal-header">
    <div className="modal-title h4">Baccarat Rules</div>
    <button type="button" className="btn-close" aria-label="Close" />
  </div>
  <div className="modal-body">
    <div>
      <style
        type="text/css"
        dangerouslySetInnerHTML={{
          __html:
            '\n        .rules-section .row.row5 {\n            margin-left: -5px;\n            margin-right: -5px;\n        }\n        .rules-section .pl-2 {\n            padding-left: .5rem !important;\n        }\n        .rules-section .pr-2 {\n            padding-right: .5rem !important;\n        }\n        .rules-section .row.row5 > [class*="col-"], .rules-section .row.row5 > [class*="col"] {\n            padding-left: 5px;\n            padding-right: 5px;\n        }\n        .rules-section\n        {\n            text-align: left;\n            margin-bottom: 10px;\n        }\n        .rules-section .table\n        {\n            color: #fff;\n            border:1px solid #444;\n            background-color: #222;\n            font-size: 12px;\n        }\n        .rules-section .table td, .rules-section .table th\n        {\n            border-bottom: 1px solid #444;\n            border-right: 1px solid #444;\n            vertical-align: middle;\n            text-align: center;\n        }\n        .rules-section ul li, .rules-section p\n        {\n            margin-bottom: 5px;\n        }\n        .rules-section::-webkit-scrollbar {\n            width: 8px;\n        }\n        .rules-section::-webkit-scrollbar-track {\n            background: #666666;\n        }\n\n        .rules-section::-webkit-scrollbar-thumb {\n            background-color: #333333;\n        }\n        .rules-section .rules-highlight\n        {\n            color: #FDCF13;\n            font-size: 16px;\n        }\n        .rules-section .rules-sub-highlight {\n            color: #FDCF13;\n            font-size: 14px;\n        }\n        .rules-section .list-style, .rules-section .list-style li\n        {\n            list-style: disc;\n        }\n        .rules-section .rule-card\n        {\n            height: 20px;\n            margin-left: 5px;\n        }\n        .rules-section .card-character\n        {\n            font-family: Card Characters;\n        }\n        .rules-section .red-card\n        {\n            color: red;\n        }\n        .rules-section .black-card\n        {\n            color: black;\n        }\n        .rules-section .cards-box\n        {\n            background: #fff;\n            padding: 6px;\n            display: inline-block;\n            color: #000;\n            min-width: 150px;\n        }\n        .rules-section img\n        {\n            height: 30px;\n            margin-right: 5px;\n        }\n        .rules-section .casino-tabs {\n            background-color: #222 !important;\n            border-radius: 0;\n        }\n        .rules-section .casino-tabs .nav-tabs .nav-link\n        {\n            color: #fff !important;\n        }\n        .rules-section .casino-tabs .nav-tabs .nav-link.active\n        {\n            color: #FDCF13 !important;\n            border-bottom: 3px solid #FDCF13 !important;\n        }\n    '
        }}
      />
      <div className="rules-section">
        <ul className="pl-2 pr-2 list-style">
          <li>
            In the Baccarat game two hands are dealt; once for the banker and
            another for the player. The player best which will win or if they
            will tie. The winning hand has the closest value to nine. In case of
            Banker winning, if banker's point sum is equals to 6, then payout
            will be 50%.
          </li>
        </ul>
      </div>
    </div>
    <div>
      <div className="rules-section">
        <h6 className="rules-highlight">Rules for Players:</h6>
        <div className="table-responsive">
          <table className="table">
            <tbody>
              <tr>
                <td rowSpan={3}>When Player’s first two cards total:</td>
                <td>0-1-2-3-4-5</td>
                <td>Draw a card</td>
              </tr>
              <tr>
                <td>6-7</td>
                <td>Stands</td>
              </tr>
              <tr>
                <td>8-9</td>
                <td>Natural-Neither hand draws</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div>
      <div className="rules-section">
        <h6 className="rules-highlight">Rules for Banker:</h6>
        <ul className="pl-2 pr-2 list-style">
          <li>
            When the PLAYER stands on 6 or 7, the BANKER will always draw on
            totals of 0-1-2-3-4 and 5, and stands on 6-7-8 and 9.When the PLAYER
            does not have a natural, the BANKER shall draw on the totals of 0-1
            or 2, and then observe the following rules:
          </li>
        </ul>
        <div className="table-responsive">
          <table className="table">
            <tbody>
              <tr>
                <td>When Banker’s first two cards total:</td>
                <td>Draws when Player’s third card is:</td>
                <td>Does not draw when Player’s third card is:</td>
              </tr>
              <tr>
                <td>3</td>
                <td>1-2-3-4-5-6-7-9-0</td>
                <td>8</td>
              </tr>
              <tr>
                <td>4</td>
                <td>2-3-4-5-6-7</td>
                <td>1-8-9-0</td>
              </tr>
              <tr>
                <td>5</td>
                <td>4-5-6-7</td>
                <td>1-2-3-8-9-0</td>
              </tr>
              <tr>
                <td>6</td>
                <td>6-7</td>
                <td>1-2-3-4-5-8-9-0</td>
              </tr>
              <tr>
                <td>7</td>
                <td colSpan={2}>STANDS</td>
              </tr>
              <tr>
                <td>8-9</td>
                <td colSpan={2}>NATURAL-NEITHER HAND DRAWS</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="pl-2 pr-2 list-style">
          <li>
            If the PLAYER takes no third card BANKER stands on 6. The hand
            closest to 9 wins.All Winning bets are paid even money.TIE bets pay
            8 for 1
          </li>
        </ul>
      </div>
    </div>
    <div>
      <div className="rules-section">
        <h6 className="rules-highlight">Side Bets:</h6>
        <ul className="pl-2 pr-2 list-style">
          <li>
            <b>Player Pair</b> - Bet on the chance that the first two cards
            dealt to the player, are a pair.
          </li>
          <li>
            <b>Banker Pair</b> - Bet on the chance that the first two cards
            dealt to the banker, are a pair.
          </li>
          <li>
            <b>Big</b> - Bet on the chance that the total number of cards dealt
            between Player and Banker is 5 or 6.
          </li>
          <li>
            <b>Small</b> - Bet on the chance that the total number of cards
            dealt between Player and Banker is 4.
          </li>
          <li>
            <b>Perfect Pair</b> - Bet on the chance that the first two Player or
            Banker cards form a pair of the same suit.
          </li>
          <li>
            <b>Either Pair</b> - Bet on the chance that either the first two
            cards of the Banker hand or the first two cards of the Player hand
            (or both) form a pair.
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>

  ),
};
export const teenPattiTestRulesData = {
  eventName: "teen9",
  title: "Teenpatti Test Rules",
  content: (
    <div>
      <div className="rules-section">
        <div>
          <img
            src="https://sitethemedata.com/v3/static/front/img/casino-rules/teen6.jpg"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  ),
};
export const teenPattiOpenRulesData = {
  eventName: "teen8",
  title: "Teenpatti Open Rules",
  content: (
    <div>
      <div className="rules-section">
        <div>
          <img
            src="https://sitethemedata.com/v3/static/front/img/casino-rules/teen6.jpg"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  ),
};
export const teenpattipoison1day = {
  eventName: "poison",
  title: "Teenpatti Poison One Day Rules",
  content: (
    <>
      <div>
        <div class="rules-section">
          <p>
            Welcome to <b>Teenpatti Poison ONE DAY</b>, a new variation of
            Teenpatti.
          </p>
          <p>
            As Teenpatti games are becoming more and more famous and popular on
            our platforms, we are excited to introduce you to{" "}
            <b>Teenpatti Poison ONE DAY</b>. The game follows the same standard
            rules of Teenpatti but at the beginning of the round the dealer
            draws a <b>Poison</b> card before dealing to the players.{" "}
            <b>The Poison</b> card is toxic and makes the player lose as soon as
            any player gets it. If no <b>Poison</b> card is dealt then the game
            continues as per Teenpatti standard rules.
          </p>
          <p>For Example:</p>
          <img
            src="https://sitethemedata.com/casino-new-rules-images/joker3.jpg"
            class="img-fluid"
          />
          <p>
            Player A wins because Player B is dealt with <b>THE POISON</b> card.
          </p>

          <h4>Standard Rules.</h4>
          <div>
            <img
              src="https://sitethemedata.com/v3/static/front/img/casino-rules/teen6.jpg"
              class="img-fluid"
            />
          </div>
        </div>
      </div>
    </>
  ),
};
export const teenPatti2020RulesData = {
  eventName: "teen20",
  title: "20-20 Teenpatti Rules",
  content: (
    <>
      <div>
        <div className="rules-section">
          <ul className="pl-2 pr-2 list-style">
            <li>
              The game is played with a regular 52 cards single deck, between 2
              players A and B.
            </li>
            <li>Each player will receive 3 cards.</li>
            <li>
              <b>Rules of regular teenpatti winner</b>
            </li>
          </ul>
          <div>
            <img src="https://sitethemedata.com/casino-new-rules-images/teen20b.jpg" />
          </div>
        </div>
      </div>
      <div>
        <div className="rules-section">
          <h6 className="rules-highlight">Rules of 3 baccarat</h6>
          <p>There are 3 criteria for winning the 3 Baccarat .</p>
          <h7 className="rules-sub-highlight">First criteria:</h7>
          <ul className="pl-2 pr-2 list-style">
            <li>Game having trio will win,</li>
            <li>If both game has trio then higher trio will win.</li>
            <li>
              Ranking of trio from high to low.
              <div className="pl-2 pr-2">1,1,1</div>
              <div className="pl-2 pr-2">K,K,K</div>
              <div className="pl-2 pr-2">Q,Q,Q</div>
              <div className="pl-2 pr-2">J,J,J</div>
              <div className="pl-2 pr-2">10,10,10</div>
              <div className="pl-2 pr-2">9,9,9</div>
              <div className="pl-2 pr-2">8,8,8</div>
              <div className="pl-2 pr-2">7,7,7</div>
              <div className="pl-2 pr-2">6,6,6</div>
              <div className="pl-2 pr-2">5,5,5</div>
              <div className="pl-2 pr-2">4,4,4</div>
              <div className="pl-2 pr-2">3,3,3</div>
              <div className="pl-2 pr-2">2,2,2</div>
            </li>
            <li>
              If none of the game have got trio then second criteria will apply.
            </li>
          </ul>
          <h7 className="rules-sub-highlight">Second criteria:</h7>
          <ul className="pl-2 pr-2 list-style">
            <li>Game having all the three face card will win.</li>
            <li>Here JACK, QUEEN AND KING are named face card.</li>
            <li>
              if both the game have all three face cards then game having
              highest face card will win.
            </li>
            <li>
              Ranking of face card from High to low :
              <div className="pl-2 pr-2">Spade King</div>
              <div className="pl-2 pr-2">Heart King</div>
              <div className="pl-2 pr-2">Club King</div>
              <div className="pl-2 pr-2">Diamond King</div>
            </li>
            <li>Same order will apply for Queen (Q) and Jack (J) also .</li>
            <li>
              If second criteria is also not applicable, then 3rd criteria will
              apply .
            </li>
          </ul>
          <h7 className="rules-sub-highlight">3rd criteria:</h7>
          <ul className="pl-2 pr-2 list-style">
            <li>Game having higher baccarat value will win .</li>
            <li>
              For deciding baccarat value we will add point value of all the
              three cards
            </li>
            <li>
              Point value of all the cards :
              <div className="pl-2 pr-2">1 = 1</div>
              <div className="pl-2 pr-2">2 = 2</div>
              <div className="pl-2 pr-2">To</div>
              <div className="pl-2 pr-2">9 = 9</div>
              <div className="pl-2 pr-2">
                10, J ,Q, K has zero (0) point value .
              </div>
            </li>
          </ul>
          <p>
            <b>Example 1st:</b>
          </p>
          <ul className="pl-2 pr-2 list-style">
            <li>
              Last digit of total will be considered as baccarat value
              <div className="pl-2 pr-2">2,5,8 =</div>
              <div className="pl-2 pr-2">
                2+5+8 =15 here last digit of total is 5 , So baccarat value is
                5.
              </div>
            </li>
          </ul>
          <p>
            <b>Example 2nd :</b>
          </p>
          <ul className="pl-2 pr-2 list-style">
            <li>1,3,K</li>
            <li>
              1+3+0 = 4 here total is in single digit so we will take this
              single digit 4 as baccarat value
            </li>
          </ul>
          <p>
            <b>
              If baccarat value of both the game is equal then Following
              condition will apply :
            </b>
          </p>
          <p>
            <b>Condition 1 :</b>
          </p>
          <ul className="pl-2 pr-2 list-style">
            <li>Game having more face card will win.</li>
            <li>
              Example : Game A has 3,4,k and B has 7,J,Q then game B will win as
              it has more face card then game A .
            </li>
          </ul>
          <p>
            <b>Condition 2 :</b>
          </p>
          <ul className="pl-2 pr-2 list-style">
            <li>
              If Number of face card of both the game are equal then higher
              value face card game will win.
            </li>
            <li>
              Example : Game A has 4,5,K (K Spade ) and Game B has 9,10,K ( K
              Heart ) here baccarat value of both the game is equal (9 ) and
              both the game have same number of face card so game A will win
              because It has got higher value face card then Game B .
            </li>
          </ul>
          <p>
            <b>Condition 3 :</b>
          </p>
          <ul className="pl-2 pr-2 list-style">
            <li>
              If baccarat value of both the game is equal and none of game has
              got face card then in this case Game having highest value point
              card will win .
            </li>
            <li>
              Value of Point Cards :<div className="pl-2 pr-2">Ace = 1</div>
              <div className="pl-2 pr-2">2 = 2</div>
              <div className="pl-2 pr-2">3 = 3</div>
              <div className="pl-2 pr-2">4 = 4</div>
              <div className="pl-2 pr-2">5 = 5</div>
              <div className="pl-2 pr-2">6 = 6</div>
              <div className="pl-2 pr-2">7 = 7</div>
              <div className="pl-2 pr-2">8 = 8</div>
              <div className="pl-2 pr-2">9 = 9</div>
              <div className="pl-2 pr-2">10 = 0 (Zero )</div>
            </li>
            <li>Example : GameA: 1,6,10 And GameB: 7,10,10</li>
            <li>
              here both the game have same baccarat value . But game B will win
              as it has higher value point card i.e. 7 .
            </li>
          </ul>
          <p>
            <b>Condition 4 :</b>
          </p>
          <ul className="pl-2 pr-2 list-style">
            <li>
              If baccarat value of both game is equal and none of game has got
              face card and high point card of both the game is of equal point
              value , then suits of both high card will be compared
            </li>
            <li>
              Example :
              <div className="pl-2 pr-2">
                Game A : 1(Heart) ,2(Heart) ,5(Heart)
              </div>
              <div className="pl-2 pr-2">
                Game B : 10 (Heart) , 3 (Diamond ) , 5 (Spade )
              </div>
            </li>
            <li>
              Here Baccarat value of both the game (8) is equal . and none of
              game has got face card and point value of both game's high card is
              equal so by comparing suits of both the high card ( A 5 of Heart ,
              B 5 of spade ) game B is declared 3 Baccarat winner .
            </li>
            <li>
              Ranking of suits from High to low :
              <div className="pl-2 pr-2">Spade</div>
              <div className="pl-2 pr-2">Heart</div>
              <div className="pl-2 pr-2">Club</div>
              <div className="pl-2 pr-2">Diamond</div>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <div className="rules-section">
          <h6 className="rules-highlight">Rules of Total :</h6>
          <ul className="pl-2 pr-2 list-style">
            <li>
              It is a comparison of total of all three cards of both the games.
            </li>
            <li>
              Point value of all the cards for the bet of total
              <div className="pl-2 pr-2">Ace = 1</div>
              <div className="pl-2 pr-2">2 = 2</div>
              <div className="pl-2 pr-2">3 = 3</div>
              <div className="pl-2 pr-2">4 = 4</div>
              <div className="pl-2 pr-2">5 = 5</div>
              <div className="pl-2 pr-2">6 = 6</div>
              <div className="pl-2 pr-2">7 = 7</div>
              <div className="pl-2 pr-2">8 = 8</div>
              <div className="pl-2 pr-2">9 = 9</div>
              <div className="pl-2 pr-2">10 = 10</div>
              <div className="pl-2 pr-2">Jack = 11</div>
              <div className="pl-2 pr-2">Queen = 12</div>
              <div className="pl-2 pr-2">King = 13</div>
            </li>
            <li>suits doesn't matter</li>
            <li>If total of both the game is equal , it is a Tie .</li>
            <li>
              If total of both the game is equal then half of your bet amount
              will returned.
            </li>
          </ul>
        </div>
      </div>
      <div>
        <div className="rules-section">
          <h6 className="rules-highlight">Rules of Pair Plus :</h6>
          <ul className="pl-2 pr-2 list-style">
            <li>This bet provides multiple option to win a price .</li>
            <li>Option 1 : Pair</li>
            <li>
              If you got pair you will get equal value return of your betting
              amount .
            </li>
            <li>Option 2 : Flush</li>
            <li>
              If you have all three cards of same suits you will get 4 times
              return of your betting amount .
            </li>
            <li>Option 3 : Straight</li>
            <li>
              If you have straight ( three cards in sequence eg : 4,5,6 eg:
              J,Q,K ) (but king ,Ace ,2 is not a straight ) you will get six
              times return of your betting amount .
            </li>
            <li>Option 4 : Trio</li>
            <li>
              If you have got all the cards of same rank ( eg: 4,4,4 J,J,J ) you
              will get 30 times return of your betting amount .
            </li>
            <li>Option 5 : Straight Flush</li>
            <li>
              If you have straight of all three cards of same suits ( Three
              cards in sequence eg: 4,5,6 ) ( but King ,Ace ,2 is not straight )
              you will get 40 times return of your betting amount .
            </li>
            <li>
              Note : If you have trio then you will receive price of trio only ,
              In this case you will not receive price of pair .
            </li>
            <li>
              If you have straight flush you will receive price of straight
              flush only , In this case you will not receive price of straigh
              and flush .
            </li>
            <li>
              It means you will receive only one price whichever is higher .
            </li>
          </ul>
        </div>
      </div>
      <div>
        <div className="rules-section">
          <h6 className="rules-highlight">Rules of Color :</h6>
          <ul className="pl-2 pr-2 list-style">
            <li>
              This is a bet for having more cards of red or Black (Heart and
              Diamond are named RED , Spade and Club are named BLACK ).
            </li>
            <li>
              <b>NOTE :</b> For side bets you can place bets on either or both
              the players .
            </li>
            <li>
              <b>NOTE :</b> In case of a tie between the player A and Player B
              bets placed on player A and Player B (Main Bets ) will be returned
              ( Pushed ).
            </li>
          </ul>
        </div>
      </div>
    </>
  ),
};
export const teen41 ={
  eventName: "teen41",
  title: "Queen Top Open Teenpatti - Rule",
  content:(
    <>
  <div>
    <div className="rules-section">
      <ul className="pl-4 pr-4 list-style">
        <li>
          Queen top teenpatti is a unique version of Indian origin game
          teenpatti (Flush).
        </li>
        <li>
          This game is played with a regular 52 cards deck between player A and
          player B.
        </li>
        <li>
          In Queen top open teenpatti all three cards of player A will be
          pre-defined for all the games. These three cards will be permanently
          placed on the table.
          <h6>3 pre-defined cards of player A</h6>
          <ul className="pl-4 pr-4 list-style">
            <li>Queen of Spade</li>
            <li>Jack of Hearts</li>
            <li>9 of Diamonds</li>
          </ul>
        </li>
        <li>
          So now the game will begin with the remaining 49 cards (52-3
          pre-defined cards = 49).
        </li>
        <li>
          Queen top open teenpatti is a three-card game. Three cards will be
          dealt to player B simultaneously (at the same time) which will decide
          the result of the game Hence that particular game will be over.
        </li>
        <li>
          Now always the last three drawn cards of player B will be removed and
          kept aside thereafter a new game will commence from the remaining 46
          cards then the same process will continue till both players have
          winning chances or otherwise up to 36 cards or so.
        </li>
        <li>
          The objective of the game is to make the best three card hands as per
          the hand rankings and therefor win.
          <h6>Ranking of card hands from Highest to Lowest</h6>
          <ul className="pl-4 pr-4 list-style">
            <li>Straight Flush (Pure Sequence)</li>
            <li>Trail (Three of a kind)</li>
            <li>Straight (Sequence)</li>
            <li>Flush (Color)</li>
            <li>Pair (Two of a kind)</li>
            <li>High card</li>
            <li>You have betting options of Back and Lay.</li>
            <li>
              Side bet market will be considered valid though the game ends in
              Tie (No Result).
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
  <div>
    <div className="rules-section">
      <div>
        <h6 className="rules-highlight">Side bet:</h6>
      </div>
      <p>
        <b>Under 21- Over 21:</b> It is a total point value of all three cards
        of Player B.
      </p>
      <ul className="pl-4 pr-4 list-style">
        <li>
          Here you can bet whether the total point value of all the 3 cards of
          player B will be under 21 or over 21.
        </li>
        <li>
          <b>Point Values:</b>
        </li>
      </ul>
      <div>
        <table className="table">
          <tbody>
            <tr>
              <td>A = 1</td>
              <td>2 = 2</td>
              <td>3 = 3</td>
              <td>4 = 4</td>
              <td>5 = 5</td>
            </tr>
            <tr>
              <td>6 = 6</td>
              <td>7 = 7</td>
              <td>8 = 8</td>
              <td>9 = 9</td>
              <td>10 = 10</td>
            </tr>
            <tr>
              <td colSpan={2}>J = 11</td>
              <td colSpan={2}>Q = 12</td>
              <td>K = 13</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>



    </>
  )
};
export const teen42 ={
  eventName: "teen42",
  title: "Jack Top Open Teenpatti Rules",
  content:(
    <>
  <div>
    <div className="rules-section">
      <ul className="pl-4 pr-4 list-style">
        <li>
          Jack top teenpatti is a unique version of Indian origin game teenpatti
          (Flush).
        </li>
        <li>
          This game is played with a regular 52 cards deck between player A and
          player B.
        </li>
        <li>
          In Jack top open teenpatti all three cards of player A will be
          pre-defined for all the games. These three cards will be permanently
          placed on the table.
          <h6>3 pre-defined cards of player A</h6>
          <ul className="pl-4 pr-4 list-style">
            <li>Jack of clubs</li>
            <li>10 of Spades</li>
            <li>8 of Spades</li>
          </ul>
        </li>
        <li>
          So now the game will begin with the remaining 49 cards (52-3
          pre-defined cards = 49).
        </li>
        <li>
          Jack top open teenpatti is a three-card game. Three cards will be
          dealt to player B simultaneously (at the same time) which will decide
          the result of the game Hence that particular game will be over.
        </li>
        <li>
          Now always the last three drawn cards of player B will be removed and
          kept aside thereafter a new game will commence from the remaining 46
          cards then the same process will continue till both players have
          winning chances or otherwise up to 36 cards or so.
        </li>
        <li>
          The objective of the game is to make the best three card hands as per
          the hand rankings and therefor win.
          <h6>Ranking of card hands from Highest to Lowest</h6>
          <ul className="pl-4 pr-4 list-style">
            <li>Straight Flush (Pure Sequence)</li>
            <li>Trail (Three of a kind)</li>
            <li>Straight (Sequence)</li>
            <li>Flush (Color)</li>
            <li>Pair (Two of a kind)</li>
            <li>High card</li>
            <li>You have betting options of Back and Lay.</li>
            <li>
              Side bet market will be considered valid though the game ends in
              Tie (No Result).
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
  <div>
    <div className="rules-section">
      <div>
        <h6 className="rules-highlight">Side bet:</h6>
      </div>
      <p>
        <b>Under 21- Over 21:</b> It is a total point value of all three cards
        of Player B.
      </p>
      <ul className="pl-4 pr-4 list-style">
        <li>
          Here you can bet whether the total point value of all the 3 cards of
          player B will be under 21 or over 21.
        </li>
        <li>
          <b>Point Values:</b>
        </li>
      </ul>
      <div>
        <table className="table">
          <tbody>
            <tr>
              <td>A = 1</td>
              <td>2 = 2</td>
              <td>3 = 3</td>
              <td>4 = 4</td>
              <td>5 = 5</td>
            </tr>
            <tr>
              <td>6 = 6</td>
              <td>7 = 7</td>
              <td>8 = 8</td>
              <td>9 = 9</td>
              <td>10 = 10</td>
            </tr>
            <tr>
              <td colSpan={2}>J = 11</td>
              <td colSpan={2}>Q = 12</td>
              <td>K = 13</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>





    </>
  )
};
export const Cmeter1 ={
  eventName: "cmeter1",
  title: "1 Card Meter Rules",
  content:(
    <>
  <div>
    <div className="rules-section">
      <ul className="pl-4 pr-4 list-style">
        <li>1 Card meter will be played with 8 deck of cards.</li>
        <li>
          In this game the value of the cards will be as follow
          <p>ACE =1, 2=2, 3=3, ……, Jack =11, Queen=12, King=13.</p>
        </li>
        <li>
          In this game there will be two players which will be named as Fighter
          A &amp; Fighter B.
        </li>
        <li>1 card each will be dealt to both the fighters.</li>
        <li>
          In this game the winner will be the fighter who will have the higher
          value card and also his point difference will be calculated.
        </li>
      </ul>
      <p>For example,</p>
      <p>Fighter A has 7.</p>
      <p>Fighter B has King (K).</p>
      <p>So fighter B will be the winner with 6 points (13-7 = 6).</p>
      <p>
        here the winning amount will be calculated on the point differences.
      </p>
      <p>Like,</p>
      <p>1 point 1 time bet amount.</p>
      <p>2 points 2 times bet amount.</p>
      <p>3 points 3 times bet amount.</p>
      <p>4 points 4 times bet amount.</p>
      <p>5 points 5 times bet amount.</p>
      <p>6 points 6 times bet amount.</p>
      <p>7 points 7 times bet amount.</p>
      <p>8 points 8 times bet amount.</p>
      <p>9 points 9 times bet amount.</p>
      <p>10 points 10 times bet amount.</p>
      <p>11 points 11 times bet amount.</p>
      <p>12 points 12 times bet amount.</p>
      <p>(12 times bet amount will be the highest)</p>
      <p>
        So in this case the difference is 6 points thus the winning amount for
        Fighter B will be 6 times of the bet amount and similarly For Fighter A
        the losing amount will be 6 times of the bet amount.
      </p>
      <ul className="pl-4 pr-4 list-style">
        <li>
          In this game If punter place bet of 100 amount &amp; If he loses by 12
          points then he will lose 1200 amount.
          <p>
            In short in this game punter can win or lose up to 12 times of his
            betting amount.{" "}
          </p>
        </li>
        <li>
          If both the fighters have same value cards but of different suits then
          the winner will be decided by the ranking of the suits
          <p>Ie. Spades hearts clubs diamonds</p>
          <p>
            And in this case the winning amount will be 1 time of the bet
            amount.
          </p>
          <p>
            If both the fighters have the same value cards and of the same suits
            then in this case it will be a tieand the bet amount will be pushed(
            Returned)
          </p>
        </li>
        <li>2% will be charged on winning amount only.</li>
      </ul>
    </div>
  </div>
    </>
  )
};
export const  Teenpatti3 ={
  eventName: "teen3",
  title: "Instant Teenpatti Rules",
  content:(
    <>

  <div>
   
    <div className="rules-section">
      <ul className="pl-4 pr-4 list-style">
        <li>
          Instant Teenpatti is a shorter version of Indian origin game
          teenpatti.
        </li>
        <li>
          This game is played with a regular 52 cards deck between Player A and
          Player B .
        </li>
        <li>
          In Instant Teenpatti all the three cards of Player A and the first two
          cards of Player B will be pre-defined for all the games .These five
          cards will be permanentley placed on the table .
        </li>
      </ul>
    </div>
  </div>
  <div>
    <div className="rules-section">
      <h6 className="rules-highlight">3 Pre-defined cards of Player A :</h6>
      <ul className="pl-4 pr-4 list-style">
        <li>King of Spades</li>
        <li>Queen of Hearts </li>
        <li>10 of Diamonds</li>
      </ul>
    </div>
  </div>
  <div>
    <div className="rules-section">
      <h6 className="rules-highlight">2 Pre-defined cards of Player B :</h6>
      <ul className="pl-4 pr-4 list-style">
        <li>9 of Clubs</li>
        <li>8 of Spades </li>
        <li>So now the game will begin with the remaining 47 cards</li>
        <li>(52-5 pre-defined cards = 47 )</li>
        <li>
          Instant Teenpatti is a one card game. one card will be dealt to Player
          B that will be the third and the last card of player B which will
          decide the result of the game. Hence that particular game will be
          over.
        </li>
        <li>
          Now always the last drawn card of player B will be removed and kept
          aside. Thereafter a new game will commence from the remaining 46 cards
          then the same process will continue till both the players have winning
          chances or otherwise upto 35 cards or so.
        </li>
        <li>
          The objective of the game is to make the best three card hands as per
          the hand rankings and therefor win.
        </li>
      </ul>
    </div>
  </div>
  <div>
    <div className="rules-section">
      <h6 className="rules-highlight">
        Rankings of card hands from Highest to Lowest :
      </h6>
      <ul className="pl-4 pr-4 list-style">
        <li>1. Straight Flush (Pure Sequence)</li>
        <li>2. Trail (Three of a Kind)</li>
        <li>3. Straight (Sequence)</li>
        <li>4. Flush (Color)</li>
        <li>5. Pair (Two of a Kind)</li>
        <li>6. High Card </li>
      </ul>
      <div>You have betting options of Back and Lay.</div>
    </div>
  </div>


    </>
  )
};
export const  Race2 ={
  eventName: "race2",
  title: "Race to 2nd Rules",
  content:(
    <>

  <div>
    
    <div className="rules-section">
      <ul className="pl-4 pr-4 list-style">
        <li>
          Race to 2nd is a new kind of game and the brilliance of this game will
          test your nerve.
        </li>
        <li>
          In this unique game the player who has the 2nd highest ranking card
          will be the winner (and not the highest ranking card )
        </li>
        <li>Race to 2nd is played with a regular single deck of 52 cards.</li>
        <li>
          This game is played among 4 players :
          <div>Player A, Player B, Player C and Player D </div>{" "}
        </li>
        <li>
          {" "}
          <div>All the 4 players will be dealt one card each.</div>{" "}
        </li>
        <li>
          <div>
            The objective of the game is to guess which player will have the 2nd
            highest ranking card and therefor win.
          </div>
        </li>
      </ul>
    </div>
  </div>
  <div>
    <div className="rules-section">
      <h6 className="rules-highlight">
        RANKINGS OF CARDS FROM HIGHEST TO LOWEST :
      </h6>
      <ul className="pl-4 pr-4 list-style">
        <li>A, K, Q, J, 10, 9, 8, 7, 6, 5, 4, 3, 2 </li>
        <li>Here Ace of spades is the highest ranking card </li>
        <li>And 2 of Diamonds is the lowest ranking card.</li>
        <li>
          If any two or more players have same hands with the same ranking cards
          but of different suits the ranking of the players will be decided
          based on below suits sequence.
        </li>
      </ul>
    </div>
  </div>
  <div>
    <div className="rules-section">
      <h6 className="rules-highlight">Suit Sequence : </h6>
      <ul className="pl-4 pr-4 list-style">
        <li>
          <div className="cards-box">
            <span className="card-character black-card ml-1">{"}"}</span>
            <span className="ml-3">SPADES </span>
            <span className="ml-3">1st</span>
            <span className="ml-3">( First )</span>
          </div>
        </li>
        <li>
          <div className="cards-box">
            <span className="card-character red-card ml-1">{"{"}</span>
            <span className="ml-3">HEARTS </span>
            <span className="ml-3">2nd</span>
            <span className="ml-3">( Second )</span>
          </div>
        </li>
        <li>
          <div className="cards-box">
            <span className="card-character black-card ml-1">]</span>
            <span className="ml-3">CLUBS </span>
            <span className="ml-3">3rd</span>
            <span className="ml-3">( Third )</span>
          </div>
        </li>
        <li>
          <div className="cards-box">
            <span className="card-character red-card ml-1">[</span>
            <span className="ml-3">DIAMONDS </span>
            <span className="ml-3">4th</span>
            <span className="ml-3">( Fourth )</span>
          </div>
        </li>
        <li>
          Example 1 :<div>If all the players have following hands </div>
          <div>Player A - 5 of Hearts </div>
          <div>Player B - Ace of Hearts </div>
          <div>Player C - 2 of Clubs </div>
          <div>Player D - King of Clubs </div>
          <div>
            Here all four Players have different hands the ranking of the cards
            will be as follows :
          </div>
          <div>Highest Ranking card (1st) will be Ace of Hearts.</div>
          <div>Second Highest Ranking card (2nd) will be King of Clubs.</div>
          <div>Third Highest Ranking card (3rd) will be 5 of Hearts.</div>
          <div>Fourth Highest Ranking card (4th) will be 2 of Clubs.</div>
          <div>
            Here the second Highest Ranking card is King of Clubs So Player D
            will be the winner.
          </div>
        </li>
        <li>
          Example 2 :<div>If all the players have following hands</div>
          <div>Player A - 3 of Spades </div>
          <div>Player B - 3 of Hearts </div>
          <div>Player C - 3 of Clubs </div>
          <div>Player D - 3 of Diamonds </div>
          <div>
            As here all four players have same hands but of different suits the
            ranking of the cards will be as follows :
          </div>
          <div>Highest Ranking card ( 1st ) will be 3 of Spades.</div>
          <div>Second Highest Ranking card (2nd ) will be 3 of Hearts.</div>
          <div>Third Highest Ranking card (3rd) will be 3 of Clubs.</div>
          <div>Fourth Highest Ranking card (4th) will be 3 of Diamonds.</div>
          <div>
            Here, the second highest ranking card is 3 of Hearts so player B
            will be the winner.
          </div>
        </li>
        <li>
          <div>
            You will have betting options of Back and Lay on every card.
          </div>{" "}
        </li>
        <li>
          <div>In this game there will be no Tie.</div>
        </li>
      </ul>
    </div>
  </div>




    </>
  )
};
export const  AmarAkbarAnthony2 ={
  eventName: "aaa2",
  title: "Amar Akbar Anthony 2 Rules",
  content:(
    <>

  
  <div>
    
    <div className="rules-section">
      <ul className="pl-4 pr-4 list-style">
        <li>If the card is ACE,2,3,4,5, or 6 Amar Wins. </li>
        <li>If the card is 7,8,9 or 10 Akbar wins. </li>
        <li>If the card is J,Q or K Anthony wins.</li>
      </ul>
    </div>
  </div>
  <div>
    <div className="rules-section">
      <p>
        <b className="rules-sub-highlight">EVEN</b>
        <span className="ml-2">(PAYOUT 2.12)</span>
      </p>
      <ul className="pl-4 pr-4 list-style">
        <li>If the card is 2 , 4 , 6 , 8 , 10 , Q</li>
      </ul>
      <p>
        <b className="rules-sub-highlight">ODD</b>
        <span className="ml-2">(PAYOUT 1.83)</span>
      </p>
      <ul className="pl-4 pr-4 list-style">
        <li>If the card is A , 3 , 5 , 7 , 9 , J , K</li>
      </ul>
      <p>
        <b className="rules-sub-highlight">RED</b>
        <span className="ml-2">(PAYOUT 1.97)</span>
      </p>
      <ul className="pl-4 pr-4 list-style">
        <li>If the card color is DIAMOND or HEART</li>
      </ul>
      <p>
        <b className="rules-sub-highlight">BLACK</b>
        <span className="ml-2">(PAYOUT 1.97)</span>
      </p>
      <ul className="pl-4 pr-4 list-style">
        <li>If the card color is CLUB or SPADE</li>
      </ul>
      <p>
        <b className="rules-sub-highlight">UNDER 7</b>
        <span className="ml-2">(PAYOUT 2.0)</span>
      </p>
      <ul className="pl-4 pr-4 list-style">
        <li>If the card is A , 2 , 3 , 4 , 5 , 6</li>
      </ul>
      <p>
        <b className="rules-sub-highlight">OVER 7</b>
        <span className="ml-2">(PAYOUT 2.0)</span>
      </p>
      <ul className="pl-4 pr-4 list-style">
        <li>If the card is 8 , 9 , 10 , J , Q , K</li>
      </ul>
      <p>
        <b>Note: </b>
        <span>
          If the card is 7, Bets on under 7 and over 7 will lose 50% of the bet
          amount.
        </span>
      </p>
      <p>
        <b className="rules-sub-highlight">CARDS</b>
        <span className="ml-2">(PAYOUT 12.0)</span>
      </p>
      <ul className="pl-4 pr-4 list-style">
        <li>A , 2 , 3 , 4 , 5 , 6 , 7 , 8 , 9 , 10 , J , Q , K</li>
      </ul>
    </div>
  </div>




    </>
  )
};
export const  Teen1 ={
  eventName: "teen1",
  title: "1 CARD ONE-DAY Rules",
  content:(
    <>
  <div>
    <div className="rules-section">
      <ul className="pl-4 pr-4 list-style">
        <li>1 CARD ONE-DAY is a very easy and fast paced game.</li>
        <li>
          This game is played with 8 decks of regular 52 cards between the
          player and dealer.
        </li>
        <li>Both, the player and dealer will be dealt one card each.</li>
        <li>
          The objective of the game is to guess whether the player or dealer
          will draw a card of the higher value and will therefore win.
        </li>
        <li>You can place your bets on the player as well as dealer.</li>
        <li>You have a betting option of Back and Lay for the main bet.</li>
        <li>
          <b>Ranking of cards :</b> from lowest to highest
        </li>
        <li>2 , 3 , 4 , 5 , 6 , 7 , 8 , 9 , 10 , J , Q , K , A</li>
        <li>
          If the player and dealer both have the same hand with the same ranking
          cards but of different suits then the winner will be decided according
          to the order of the suits.
        </li>
        <li>
          <b>Order of suits :</b> from highest to lowest
        </li>
        <li>Spades , Hearts , Clubs , Diamonds</li>
        <li>eg Clubs ACE Diamonds ACE</li>
        <li>Here ACE of Clubs wins.</li>
        <li>
          <b>TIE :</b> If both,the player and dealer hands have the same ranking
          cards which are of the same suit then it will be a TIE. In that case
          bets placed (Back and Lay ) on both the player and dealer will be
          returned. (pushed)
        </li>
        <li>eg: Ace of Spades Ace of Spades</li>
        <li>
          <b>7 DOWN 7 UP :</b> Here you can bet whether it will be a 7Down card
          or a 7UP card irrespective of suits.
        </li>
        <li>
          <b>7DOWN cards:</b> A, 2, 3, 4, 5, 6
        </li>
        <li>
          <b>7UP cards :</b> 8, 9, 10, J, Q, K
        </li>
        <li>
          <b>CARD 7 :</b> If the card drawn is 7, bets placed on both, 7Down and
          7Up will lose half of the bet amount.
        </li>
        <li>
          For 7Down- 7Up you can bet on either or both the player and dealer.
        </li>
        <li>
          <b>Note :</b> In case of a <b>TIE</b> between the player and dealer,
          bets placed on 7Down and 7Up will be considered valid.
        </li>
      </ul>
    </div>
  </div>






    </>
  )
};
export const  Teen120 ={
  eventName: "teen120",
  title: "1 CARD 20-20 Rules",
  content:(
    <>
  <div>
    <div className="rules-section">
      <ul className="pl-4 pr-4 list-style">
        <li>1 CARD 20-20 is a very easy and fast paced game.</li>
        <li>
          This game is played with 8 decks of regular 52 cards between the
          player and dealer.
        </li>
        <li>Both, the player and dealer will be dealt one card each.</li>
        <li>
          The objective of the game is to guess whether the player or dealer
          will draw a card of the higher value and will therefore win.
        </li>
        <li>You can place your bets on the player as well as dealer.</li>
        <li>
          <b>Ranking of cards :</b> from lowest to highest
        </li>
        <li>2 , 3 , 4 , 5 , 6 , 7 , 8 , 9 , 10 , J , Q , K , A</li>
        <li>
          If the player and dealer both have the same hands with the same
          ranking cards but of different suits then the winner will be decided
          according to the order of the suits
        </li>
        <li>
          <b>Order of suits :</b> from highest to lowest
        </li>
        <li>Spades , Hearts , Clubs , Diamonds</li>
        <li>eg Clubs ACE Diamonds ACE</li>
        <li>Here ACE of Clubs wins.</li>
        <li>
          If both,the player and dealer hands have the same ranking cards which
          are of the same suit, then it will be a TIE.
        </li>
        <li>eg Spades ACE Spades ACE</li>
        <li>
          In case of a TIE ,bets placed on both the player and dealer will lose
          the bet amount.
        </li>
      </ul>
    </div>
  </div>
  <div>
    <div className="rules-section">
      <h6 className="rules-highlight">Side Bets</h6>
      <ul className="pl-4 pr-4 list-style">
        <li>
          <b>Pair :</b> Here you can bet that both, the player and dealer will
          have the same ranking cards irrespective of suits
        </li>
        <li>
          <b>Tie :</b> Here you can bet that the game will be a Tie.
        </li>
        <li>
          <b>Note :</b> In case of a Tie between the player and dealer, bets
          placed on Side bets will be considered valid.
        </li>
      </ul>
    </div>
  </div>







    </>
  )
};

