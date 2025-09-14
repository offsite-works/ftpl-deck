import React, { useState, useEffect } from "react";
import { FaEyeSlash } from "react-icons/fa";

import "./problem-comp.scss";
//styles
import Line from "../../img/problem/problemLine.png";
import ProblemBg from "../../img/problem/p-bg.png";
import FirstAnim from "../../img/problem/firstAnim.png";
import FAnimHand from "../../img/problem/fAnim-hand.png";
import FAnimText from "../../img/problem/firstText.png";
import SecondAnimBg from "../../img/problem/2ndBg1.png";
import SecondAnimBg2 from "../../img/problem/2ndBg2.png";
import SecondAnimAnd from "../../img/problem/2ndAnd.png";
import SecondAnimText from "../../img/problem/2ndText.png";
import SecondAnimTime from "../../img/problem/2ndTime.png";
import ThirdAnimBg from "../../img/problem/3rdBg.png";
import ThirdAnimText from "../../img/problem/3rdText.png";
import ThirdAnimImg from "../../img/problem/3rdImg.png";
import FourthAnimBg from "../../img/problem/fourthAnimBg.png";
import FourthAnimImg from "../../img/problem/fourthAnimImg.png";
import FourthAnimText from "../../img/problem/fourthAnimText.png";
import FifthAnimBg from "../../img/problem/fifthAnimBg.png";
import FifthAnimText from "../../img/problem/fifthAnimText.png";
import SixthAnimBg from "../../img/problem/sixthAnimBg.png";
import SixthAnimText from "../../img/problem/sixthAnimText.png";
import SixthAnimPhone from "../../img/problem/sixthAnimPhone.png";

export default function ProblemComp({ navID }) {
  const [textId, setTextId] = useState(0);
  const textdata = [
    {
      id: 1,
      text: "Lack of real-time visibility into vendor performance and activities.",
    },
    {
      id: 2,
      text: `Manual and time-consuming vendor onboarding processes. `,
    },
    {
      id: 3,
      text: "Inadequate tracking mechanisms lead to difficulties in enforcing KPIs.",
    },
    {
      id: 4,
      text: "Penalizes deviations by highlighting variances ",
    },
    {
      id: 5,
      text: "Inaccurate or delayed payment verification processes. ",
    },
    {
      id: 6,
      text: "Thousands of entries in vendor bills make verification impossible. ",
    },
  ];
  const handleClick = (id) => {
    setTextId(id);
  };

  useEffect(() => {
    if (navID === 1) {
      setTextId(1);
    }
  }, [navID]);

  return (
    <div className="problem-comp-main-container">
      <img src={ProblemBg} alt="" className="problemBg" />
      <div className="problemHeading">
        The Vendor <span>Management</span> Challenge
      </div>
      <div className="problemWrapper">
        <div className="problemLeft">
          <div className="wrapper">
            <img
              src={Line}
              alt=""
              className="problem-lbg"
              style={{
                transform:
                  textId === 1
                    ? "translateY(3vh)"
                    : textId === 2
                    ? "translateY(15.5vh)"
                    : textId === 3
                    ? "translateY(28.8vh)"
                    : textId === 4
                    ? "translateY(38.5vh)"
                    : textId === 5
                    ? "translateY(48vh)"
                    : textId === 6
                    ? "translateY(60vh)"
                    : "",
              }}
            />
            <div className="problem-texts">
              {textdata.map((item) => {
                return (
                  <p
                    key={item.id}
                    onMouseEnter={() => handleClick(item.id)}
                    style={{
                      color: item.id === textId ? "white" : "#CEE9FA",
                      // fontStyle: item.id === textId && "italic",
                      // transform: item.id === textId && "scale(1.05)",
                      // marginBottom: item.id === textId ? "0.5vw" : "0",
                      // fontSize: item.id === textId && "1.5vw",
                      lineHeight: item.id === textId && "1.8vw",
                      fontWeight: item.id === textId && "500",
                    }}
                  >
                    <span
                      style={{
                        color: item.id === textId ? "white" : "#CEE9FA",
                      }}
                    >
                      &#9673;
                    </span>{" "}
                    {item.text}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
        <div className="problemRight">
          <div className="wrapper">
            <div
              className="firstAnim"
              style={{
                opacity: textId === 1 ? "1" : "0",
              }}
            >
              <img src={FirstAnim} alt="" />
              <div className="fHand">
                <img
                  src={FAnimHand}
                  alt=""
                  className="fAnimHand"
                  style={{
                    transform: textId === 1 && "scale(1.1)",
                  }}
                />
              </div>
              <div
                className="dtextAnim"
                style={{
                  transform: textId === 1 && "scale(1)",
                }}
              >
                <img src={FAnimText} alt="" />
              </div>
            </div>

            {/* -------------- Seconfd Anim------------ */}
            <div
              className="secondAnim"
              style={{
                opacity: textId === 2 && "1",
              }}
            >
              <img src={SecondAnimBg2} alt="" className="secondAnimBg2" />
              <img
                src={SecondAnimBg}
                alt=""
                className="secondAnimBg"
                style={{
                  opacity: textId === 2 && "0",
                }}
              />

              <img
                src={SecondAnimText}
                alt=""
                className="secondAnimText"
                style={{
                  opacity: textId === 2 && "1",
                }}
              />
              <img
                src={SecondAnimTime}
                alt=""
                className="secondAnimTime"
                style={{
                  transform: textId === 2 && "translateX(0)",
                }}
              />
              <img
                src={SecondAnimAnd}
                alt=""
                className="secondAnimAnd"
                style={{
                  transform: textId === 2 && "translateY(0)",
                  opacity: textId === 2 && "1",
                }}
              />
            </div>

            {/* -------------- ThirdAnim------------ */}

            <div
              className="thirdAnim"
              style={{
                opacity: textId === 3 && "1",
              }}
            >
              <img src={ThirdAnimBg} alt="" className="thirdAnimBg" />
              <img src={ThirdAnimImg} alt="" className="thirdAnimImg" style={{
                transform:  textId === 3 &&"translate(1%,-1%)"
              }}/>
              <div className="thirdAnimInner">
                <img
                  src={ThirdAnimText}
                  alt=""
                  className="thirdAnimText"
                 
                />
                <div className="thirdBgDiv" style={{
                  height: textId === 3 &&  "82%"
                }}></div>
              </div>
            </div>

            {/* -------------- Fouth Anim------------ */}
            <div
              className="fourthAnim"
              style={{
                opacity: textId === 4 && "1",
              }}
            >
              <img src={FourthAnimBg} alt="" className="fourthAnimBg" />
              <div className="fourthAnimInner">
                <img
                  src={FourthAnimText}
                  alt=""
                  className="fourthAnimText"
                  style={{
                    transform: textId === 4 && "scale(1)",
                  }}
                />
                <img
                  src={FourthAnimImg}
                  alt=""
                  className="fourthAnimImg"
                  style={{
                    transform: textId === 4 && "scale(1)",
                  }}
                />
              </div>
            </div>

            {/* -------------- fifth Anim------------ */}
            <div
              className="fifthAnim"
              style={{
                opacity: textId === 5 && "1",
              }}
            >
              <img src={FifthAnimBg} alt="" className="fifthAnimBg" />
              <div className="fifthAnimInner">
                <img
                  src={FifthAnimText}
                  alt=""
                  className="fifthAnimText"
                  style={{
                    transform: textId === 5 && "scale(1)",
                  }}
                />
              </div>
            </div>

            {/* -------------- Sixth Anim------------ */}
            <div
              className="sixthAnim"
              style={{
                opacity: textId === 6 && "1",
              }}
            >
              <img src={SixthAnimBg} alt="" className="sixtAnimBg" />
              <div className="sixthAnimInner">
                <img
                  src={SixthAnimPhone}
                  alt=""
                  className="sixtAnimPhone"
                  style={{
                    transform: textId === 6 && "scale(1)",
                  }}
                />
                <img
                  src={SixthAnimText}
                  alt=""
                  className="sixtAnimText"
                  style={{
                    transform: textId === 6 && "translateX(0)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
