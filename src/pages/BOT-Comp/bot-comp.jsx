import React, { useState, useEffect } from "react";
//styles
import "./bot-comp.scss";
// ----------------------- images
import BotLogo from "../../img/bot/main-logo.png";
import CenterImg from "../../img/bot/vector.png";
import BotCard1 from "../../img/bot/card1.png";
import BotCard2 from "../../img/bot/card2.png";
import BotCard3 from "../../img/bot/card3.png";
import CardInnerImg from "../../img/bot/cardInnerImg.png";
import Card2Inner from "../../img/bot/card2Inner.png";
import Rupees from "../../img/bot/ruppe.png";
import RupeesRect from "../../img/bot/rupeerect.png";
import TimeImg from "../../img/bot/time.png";
import TimeRect from "../../img/bot/timerect.png";
import Automate from "../../img/bot/automate.png";
import AutomateRect from "../../img/bot/automateRect.png";

import RupeesVector1 from '../../ImgS/rupees-vector1.png';
import RupeesVector2 from '../../ImgS/rupees-vector2.png';
import ClockVector1 from '../../ImgS/clock-vector1.png';
import ClockVector2 from '../../ImgS/clock-vector2.png';
import AutomateVector1 from '../../ImgS/automate-vector1.png';
import AutomateVector2 from '../../ImgS/automate-vector2.png';




export default function BOTComp({ navID }) {
  const [botAnim, setBotAnim] = useState(0);
  const [cardTextAnim, setCardTextAnim] = useState(0);
  const [operateOperation, setOperateOperation] = useState(false);
  const [tTrigger, setTTrigger] = useState(false)



  useEffect(() => {
    if (navID >= 4) {
      if (botAnim === 0) {
        setTimeout(() => {
          setBotAnim(1);
        }, 2000);
      } else if (botAnim === 1) {
        setTimeout(() => {
          setBotAnim(2);
        }, 1500);
      } else if (botAnim === 2) {
        setTimeout(() => {
          setBotAnim(3);
        }, 1000);
      } else if (botAnim === 3) {
        setTimeout(() => {
          setBotAnim(4);
        }, 1000);
      } else if (botAnim === 4) {
        setTimeout(() => {
          setBotAnim(5);
        }, 1000);
      }
    }
  }, [navID, botAnim]);

  useEffect(() => {
    if (navID >= 4) {
      setTimeout(() => {
        setOperateOperation(!operateOperation);
      }, 3000);
    }
  }, [operateOperation, navID]);

  useEffect(() => {
    setTimeout(() => {
      if (!tTrigger) {
        setTTrigger(true)
      }
      else if (tTrigger) {
        setTTrigger(false)
      }

    }, 4000);
  }, [tTrigger])

  return (
    <div className="bot-comp-main-container">
      <div className="botLogo">
        <img src={BotLogo} alt="" />
      </div>
      <img src={CenterImg} alt="" className="centerImg" />
      <div className="botWrapper">
        <div className="textWrapper">
          <h2
            style={{
              opacity: botAnim >= 1 && "0",
            }}
          >
            FTPL proposes to implement Compliance Adherence <br /> Contract
            Performance Management System (CACPMS) on
          </h2>
          <h2 className="botTextWrapper">
            <span
              style={{
                transform:
                  botAnim >= 1 && botAnim < 2
                    ? "scale(3)"
                    : botAnim >= 2 && "scale(10)",
                paddingBottom:
                  botAnim >= 1 && botAnim < 2 ? "3vw" : botAnim >= 2 && "0.5vw",
                opacity: botAnim >= 2 && "0",
              }}
            >
              B-O-T{" "}
            </span>
            <p
              style={{
                opacity: botAnim >= 1 && "0",
              }}
            >
              Module.
            </p>
          </h2>
        </div>
        <div className="cardWrapper">
          <div className="botCard">
            <div
              className="botAnimText"
              style={{
                transform: botAnim >= 3 && "translateY(-200%)",
              }}
            >
              <span>B</span>uild
            </div>
            <img src={BotCard1} alt="" className="botCardImg" />
            <div className="botCardText">
              <h4>Build</h4>
              <p>
                <b>Customized Solutions:</b> FTPL tailors to the bank's specific
                needs.
              </p>
              <p>
                <b>Precision Crafting:</b> FTPL refines for the bank's perfect
                fit
              </p>
              <img src={CardInnerImg} alt="" className="cardInnerImg" />
            </div>
          </div>
          <div className="botCard">
            <div
              className="botAnimText"
              style={{
                transform: botAnim >= 4 && "translateY(-200%)",
              }}
            >
              <span>O</span>perate
            </div>
            <img src={BotCard2} alt="" className="botCardImg" />
            <div className="botCardText">
              <h4>Operate</h4>
              <p>
                <b>Expert Navigation:</b> FTPL's specialists steer operations
                seamlessly.
              </p>
              <p>
                <b>Precision Crafting:</b> FTPL ensures CACPMS runs at full
                throttle.
              </p>
              <div className="operateCard">
                <img src={Card2Inner} alt="" className="card2Inner" />
                <div className="functional">
                  <div className="dotDiv">
                    <div
                      className="dot"
                      style={{
                        transform: operateOperation && "translateX(130%)",
                      }}
                    ></div>
                  </div>
                  <div className="txtDiv">
                    <div
                      className="txtOne"
                      style={{
                        opacity: operateOperation && "0",
                        transform: operateOperation && "scale(0.5)",
                      }}
                    >
                      100% <br /> Functioning
                    </div>
                    <div
                      className="txtTwo"
                      style={{
                        opacity: !operateOperation && "0",
                        transform: operateOperation && "scale(1.4)",
                      }}
                    >
                      100% Functioning
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="botCard">
            <div
              className="botAnimText"
              style={{
                transform: botAnim >= 5 && "translateY(-200%)",
              }}
            >
              <span>T</span>ransfer
            </div>
            <img src={BotCard3} alt="" className="botCardImg" />
            <div className="botCardText">
              <h4>Transfer</h4>
              <p>
                <b>Passing the Baton:</b> FTPL hands over operational reins
                post-success.
              </p>
              <p>
                <b>Seamless Transition:</b> FTPL facilitates a smooth handover
                to the bank's team.
              </p>
              <div className="transferInner">
                <div className="rupeetxt">
                  <img src={RupeesRect} alt="" className="rupeeRect" />
                  <div className="rupeeInfo">
                    <img className='rupees-vector1' src={RupeesVector1} alt="" />
                    <img className='rupees-vector2' src={RupeesVector2} alt=""
                      style={{
                        clip: tTrigger && 'rect(0vw, 5vw, 5vw, 0px)'
                      }}
                    />


                  </div>
                </div>
                <div className="automatetxt">
                  <img src={AutomateRect} alt="" className="automateRect" />
                  <div className="automateInfo">
                    <img className="automate-vector1" src={AutomateVector1} alt="" />
                    <img className="automate-vector2" src={AutomateVector2} alt=""
                      style={{
                        clip: tTrigger && 'rect(0vw, 5vw, 5vw, 0px)'
                      }}
                    />

                  </div>
                </div>
              </div>
              <div className="timeInner">
                <img src={TimeRect} alt="" className="timeRect" />
                <div className="timeInfo">
                  <img className="clock-vector1" src={ClockVector1} alt="" />
                  <img className="clock-vector2" src={ClockVector2} alt=""
                    style={{
                      clip: !tTrigger && 'rect(0vw, 5vw, 5vw, 0px)'
                    }}
                  />

                  <div className="timeLayer"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
