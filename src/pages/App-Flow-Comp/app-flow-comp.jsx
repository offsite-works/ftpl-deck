import React, { useRef, useLayoutEffect, useState } from "react";
import gsap from "gsap";

import "./app-flow-comp.scss";
import { ScrollTrigger } from "gsap/all";

import flowOne from "../../img/flow/flow-one.png";
import flowTwo from "../../img/flow/flow-two.png";
import flowThree from "../../img/flow/flow-three.png";
import flowFour from "../../img/flow/flow-four.png";
import flowFive from "../../img/flow/flow-five.png";
import flowSix from "../../img/flow/flow-six.png";
import flowSeven from "../../img/flow/flow-seven.png";
import flowEight from "../../img/flow/flow-eight.png";
import flowNine from "../../img/flow/flow-nine.png";
import flowTen from "../../img/flow/flow-ten.png";
import flowEleven from "../../img/flow/flow-eleven.png";
import flowTwelve from "../../img/flow/flow-twelve.png";
import flowThirteen from "../../img/flow/flow-thirteen.png";
import flowFourteen from "../../img/flow/flow-fourteen.png";
import flowFifteen from "../../img/flow/flow-fifteen.png";
import flowSixteen from "../../img/flow/flow-sixteen.png";
import flowSeventeen from "../../img/flow/flow-seventeen.png";
import step from "../../img/flow/step.png";

export default function AppFlowComp({ navID }) {
  const pageRef = useRef(null);
  const elementThreeRef = useRef(null);
  const [isAnimationPlayed, setIsAnimationPlayed] = useState(false);

  useLayoutEffect(() => {
    if (navID === 5 && !isAnimationPlayed) {
      gsap.registerPlugin(ScrollTrigger);

      const tlFlow = gsap.timeline({
        delay: 1,
        scrollTrigger: {
          trigger: ".element-one",
          start: "top bottom",
          end: "bottom top",
        },
      });

      const tlFlowTwo = gsap.timeline({
        scrollTrigger: {
          trigger: ".element-three",
          start: "top bottom",
          end: "bottom top",
        },
      });

      const tlFlowThree = gsap.timeline({
        scrollTrigger: {
          trigger: ".element-five",
          start: "top bottom",
          end: "bottom top",
        },
      });

      gsap.set(".flow-one img", {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
      });
      gsap.set(".flow-two img", {
        clipPath: "polygon(0% 0%, 71% 0%, 71% 100%, 0% 100%)",
      });
      gsap.set(".flow-three img", {
        clipPath: "polygon(0% 0%, 77% 0%, 77% 100%, 0% 100%)",
      });
      gsap.set(".step-one img", {
        clipPath: "inset(0% 0% 100% 0%)",
      });
      gsap.set(".flow-five img", {
        clipPath: "inset(0% 0% 100% 0%)",
      });
      gsap.set(".flow-six img", {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
      });
      gsap.set(".step-two img", {
        clipPath: "inset(0% 0% 100% 0%)",
      });
      gsap.set(".flow-seven img", {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
      });
      gsap.set(".flow-eight img", {
        clipPath: "polygon(0% 0%, 75% 0%, 75% 100%, 0% 100%)",
      });
      gsap.set(".flow-nine img", {
        clipPath: "polygon(0% 0%, 74% 0%, 74% 100%, 0% 100%)",
      });
      gsap.set(".step-three img", {
        clipPath: "inset(0% 0% 100% 0%)",
      });
      gsap.set(".flow-eleven img", {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
      });
      gsap.set(".flow-fourteen img", {
        clipPath: "polygon(0% 0%, 30% 0%, 30% 100%, 0% 100%)",
      });
      gsap.set(".step-four img", {
        clipPath: "inset(0% 0% 100% 0%)",
      });

      tlFlow
        .to(".flow-one img", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 0.5,
        })
        .from(".flow-two img", {
          x: "-100%",
          duration: 0.5,
        })
        .to(".flow-two img", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 0.5,
        })
        .from(".flow-three img", {
          x: "-100%",
          duration: 0.5,
        })
        .to(".flow-three img", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 0.5,
        })
        .from(".flow-four img", {
          x: "-100%",
          duration: 0.5,
        })
        .to(
          ".step-one img",
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
          },
          "-=0.5"
        )
        .to(".flow-five img", {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.5,
        })
        .to(".flow-six img", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 1,
        })
        .to(
          ".step-two img",
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
          },
          "-=0.5"
        );

      tlFlowTwo
        .to(".flow-seven img", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        })
        .from(".flow-eight img", {
          x: "-100%",
          duration: 0.5,
        })
        .to(".flow-eight img", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        })
        .from(".flow-nine img", {
          x: "-100%",
          duration: 0.5,
        })
        .to(".flow-nine img", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        })
        .from(".flow-ten img", {
          x: "-100%",
          duration: 0.5,
        })
        .to(
          ".step-three img",
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
          },
          "-=0.5"
        )
        .to(".flow-eleven img", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        })
        .from(".flow-twelve img", {
          x: "-100%",
          duration: 0.5,
        })
        .from(".flow-thirteen img", {
          x: "-100%",
          duration: 0.5,
        })
        .to(
          ".step-four img",
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
          },
          "-=0.5"
        );

      tlFlowThree
        .from(".flow-fourteen img", {
          x: "-100%",
          duration: 0.5,
        })
        .to(".flow-fourteen img", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        })
        .from(".flow-fifteen img", {
          x: "-100%",
          duration: 0.5,
        })
        .to(
          ".step-five",
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
          },
          "-=0.5"
        )
        .from(".flow-sixteen img", {
          x: "-150%",
          duration: 0.5,
        })
        .from(".flow-seventeen img", {
          x: "-100%",
          duration: 0.5,
          onComplete: () => {
            setIsAnimationPlayed(true);
          },
        });

      //   return () => {
      //     tlFlow.kill();
      //     tlFlowTwo.kill();
      //     tlFlowThree.kill();
      //   };
    }
  }, [navID]);

  return (
    <div className="app-flow-comp-main-container" ref={pageRef}>
      <div className="logo">
        <img src="logo192.png" alt="logo" />
      </div>
      <div className="heading">
        <h1>
          cscpms <span className="heading-gradient">process</span> flow
        </h1>
      </div>
      <div className="flow-container">
        <div className="element-one">
          <div className="flow-one">
            <img src={flowOne} alt="flow" />
          </div>
          <div className="flow-two">
            <img src={flowTwo} alt="flow" />
          </div>
          <div className="flow-three">
            <img src={flowThree} alt="flow" />
          </div>
          <div className="flow-four">
            <img src={flowFour} alt="flow" />
          </div>
          <div className="step-one">
            <img src={step} alt="step" />
          </div>
        </div>
        <div className="element-two w-full flex items-center">
          <div className="flow-five">
            <img src={flowFive} alt="flow" />
          </div>
          <div className="flow-six">
            <img src={flowSix} alt="flow" />
          </div>
          <div className="step-two">
            <img src={step} alt="step" />
          </div>
        </div>
        <div ref={elementThreeRef} className="element-three">
          <div className="flow-seven">
            <img src={flowSeven} alt="flow" />
          </div>
          <div className="flow-eight">
            <img src={flowEight} alt="flow" />
          </div>
          <div className="flow-nine">
            <img src={flowNine} alt="flow" />
          </div>
          <div className="flow-ten">
            <img src={flowTen} alt="flow" />
          </div>
          <div className="step-three">
            <img src={step} alt="step" />
          </div>
        </div>
        <div className="element-four">
          <div className="flow-eleven">
            <img src={flowEleven} alt="flow" />
          </div>
          <div className="flow-twelve">
            <img src={flowTwelve} alt="flow" />
          </div>
          <div className="flow-thirteen">
            <img src={flowThirteen} alt="flow" />
          </div>
          <div className="step-four">
            <img src={step} alt="step" />
          </div>
        </div>
        <div className="element-five w-full lg:scale-95 flex lg:justify-center items-center">
          <div className="flow-fourteen w-3/4 h-full overflow-hidden">
            <img
              src={flowFourteen}
              alt="flow"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flow-fifteen w-1/4 h-full overflow-hidden">
            <img
              src={flowFifteen}
              alt="flow"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="step-five absolute top-0 left-0 w-fit h-[120px] lg:h-[200px] mt-[61.5rem] ml-[7.5rem] lg:mt-[99rem] lg:ml-[11rem]">
            <img
              src={step}
              alt="step"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
        <div className="element-six w-full flex justify-center items-center">
          <div className="flow-sixteen w-1/4 h-full flex lg:justify-center overflow-hidden">
            <img
              src={flowSixteen}
              alt="flow"
              className="w-3/4 h-full object-contain"
            />
          </div>
          <div className="flow-seventeen w-3/4 h-full overflow-hidden">
            <img
              src={flowSeventeen}
              alt="flow"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
