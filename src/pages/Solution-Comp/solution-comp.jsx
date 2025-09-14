import React, { useState, useEffect } from "react";

//styles
import "./solution-comp.scss";
import solutionBg from "../../ImgS/s-bg.png";
import Line from "../../ImgS/solLine1.png";
import SolImg1 from "../../ImgS/solImg1.png";
import SolImg2 from "../../ImgS/solImg2.png";
import SolTablet from "../../ImgS/solTablet.png";
import SolImg3 from "../../ImgS/solImg3.png";
import SolImg4 from "../../ImgS/solImg4.png";
import SolImg5 from "../../ImgS/solImg5.png";
import Sol3Hand from "../../ImgS/sol3hand.png";

export default function SolutionComp({ navID }) {
  const [textId, setTextId] = useState(1);
  const [count, setCount] = useState(0);
  const [toggle, setToggle] = useState(false);
  const [slider, setSlider] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setToggle(!toggle);
    }, 2000);
  }, [toggle]);

  useEffect(() => {
    if (textId === 1) {
      setTimeout(() => {
        setCount(1);
      }, 1000);
    }
    if (textId === 2) {
      setTimeout(() => {
        setCount(2);
      }, 1000);
    }
    if (textId === 3) {
      setTimeout(() => {
        setCount(3);
      }, 1000);
    }
    if (textId === 4) {
      setTimeout(() => {
        setCount(4);
      }, 1000);
    }
    if (textId === 5) {
      setTimeout(() => {
        setCount(5);
      }, 1000);
    }
    if(navID === 2){
      setTimeout(()=>{
        setSlider(true);
      },500)
    }
  });

  const textdata = [
    {
      id: 1,
      text: "Automation of Contract Authoring and Onboarding process.",
    },
    {
      id: 2,
      text: `Automation of Vendor Performance strictly on the basis of mapped KPIs`,
    },
    {
      id: 3,
      text: "Automation of contract renewals,Re-negotiations",
    },
    {
      id: 4,
      text: "Live interactive dashboards with daily data uploading with the help of a middleware. ",
    },
    {
      id: 5,
      text: "In large value loans,contributing maximum income to the company. ",
    },
  ];
  const handleClick = (id) => {
    setTextId(id);
  };

  return (
    <div className="solution-comp-main-container">
      <img src={solutionBg} alt="" className="solutionBg" />
      <div className="solutionHeading">
        Key <span>Features</span> at a glance
      </div>
      <div className="solutionWrapper">
        <div className="solutionRight">
          <div className="wrapper" style={{transform:slider && "translateX(-0.75vw)" }}>
            <div className="firstAnim">
              <div
                className="solBox1"
                style={{
                  opacity: textId === 1 && 1,
                  transform: count === 1 && "scale(0.95)",
                }}
              >
                <img className="solImg solImg1" src={SolImg1} alt=""  />
                <div
                  className="automation-circle"
                  style={{ backgroundColor: count === 1 && "#185BC3" }}
                >
                  <h2 style={{ opacity: toggle && 0 }}>
                    {" "}
                    Automation <br /> on Boarding <br /> process
                  </h2>
                </div>
              </div>
              <div className="solBox1" style={{ opacity: textId === 2 && 1 }}>
                <img className="solImg" src={SolImg2} alt="" />
                <img
                  className="sol-tablet"
                  src={SolTablet}
                  alt=""
                  style={{
                    transform: count === 2 && "translate(-25%,-55%) scale(0.9)",
                  }}
                />
                <div
                  className="anim2Text"
                  style={{
                    transform: count === 2 && "translateX(0.75vw)",
                  }}
                >
                  <h3>
                    Mapped <span>as Per</span>
                    <span className="span2"> KPI</span>
                  </h3>
                </div>
              </div>

              <div
                className="solBox1"
                style={{
                  opacity: textId === 4 && 1,
                  transform: count === 4 && "scale(0.92)",
                }}
              >
                <img className="solImg solImg4" src={SolImg4} alt="" />
                <h2
                  className="live-interactive"
                  style={{ transform: count === 4 && "translateX(0.75vw)" }}
                >
                  LIVE <span> Interactive Dashboards</span>
                </h2>
              </div>
              <div
                className="solBox1"
                style={{
                  opacity: textId === 5 && 1,
                  transform: count === 5 && "scale(0.92)",
                }}
              >
                <img className="solImg solImg5" src={SolImg5} alt="" />
                <h2
                  className="live-interactive interactive1"
                  style={{ transform: count === 5 && "translateX(0.75vw)" }}
                >
                  PREVENTING <br /> <span> Leakage of Income</span>
                </h2>
              </div>
              <div className="solBox3" style={{ opacity: textId === 3 && 1 }}>
                <img
                  className="solImg3"
                  src={SolImg3}
                  alt=""
                  // style={{ opacity: textId === 3 && 1 }}
                />
                <img
                  src={Sol3Hand}
                  alt=""
                  className="sol3hands"
                  style={{
                    opacity: textId === 3 && 1,
                    transform: count === 3 && "scale(1)",
                  }}
                />
                <div
                  className="sol3Text"
                  style={{
                    opacity: textId === 3 && 1,
                    transform: count === 3 && "translateX(0.75vw)",
                  }}
                >
                  <h3>Automation</h3>
                  <p>of Contract Renewals</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="solutionLeft">
          <div className="wrapper">
            <img
              src={Line}
              alt=""
              className="solution-lbg"
              style={{
                transform:
                  textId === 1
                    ? "translateY(3vh)"
                    : textId === 2
                    ? "translateY(17.8vh)"
                    : textId === 3
                    ? "translateY(32.8vh)"
                    : textId === 4
                    ? "translateY(47.8vh)"
                    : textId === 5
                    ? "translateY(62.5vh)"
                    : "",
              }}
            />
            <div className="solution-texts">
              {textdata.map((item) => {
                return (
                  <p
                    key={item.id}
                    onMouseEnter={() => handleClick(item.id)}
                    style={{
                      color: item.id === textId ? "white" : "#CEE9FA",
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
      </div>
    </div>
  );
}
