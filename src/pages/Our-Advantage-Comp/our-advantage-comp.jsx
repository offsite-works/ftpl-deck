import React, { useState, useEffect } from "react";
import "./our-advantage-comp.scss";
import uspD1 from "../../ImgS/uspD1.png";
import uspD3 from "../../ImgS/uspD3.png";
import uspD4 from "../../ImgS/uspD4.png";
import uspD5 from "../../ImgS/uspD5.png";
import uspD7 from "../../ImgS/uspD7.png";
import uspD8 from "../../ImgS/uspD8.png";
import FTPLeft from "../../ImgS/FtpLeft.png";
import FTPLeftB from "../../ImgS/FtpLeftB.png";
import FTPRight from "../../ImgS/FtpRight.png";
import FTPRightB from "../../ImgS/FtpRightB.png";
import FTPLBot from "../../ImgS/FtplBot.png";
import FTPLBotB from "../../ImgS/FtplBotB.png";
import Bg from "../../ImgS/oaBg.png";
import BottomC from "../../ImgS/bottomC.png";
import usp0 from "../../ImgS/usp0.png";
import usp1 from "../../ImgS/usp1.png";
import usp2 from "../../ImgS/usp2.png";
import usp3 from "../../ImgS/usp3.png";
import usp4 from "../../ImgS/usp4.png";
import usp5 from "../../ImgS/usp5.png";
import usp6 from "../../ImgS/usp6.png";
import usp7 from "../../ImgS/usp7.png";


import Road from "../../ImgS/Mroad1.png";
import Board22 from "../../ImgS/board22.png";
import Board23 from "../../ImgS/board23.png";
import ArrowsRd from "../../ImgS/arrows-rd.png";
import RdMapBg2 from "../../ImgS/RdFinalBg.png";
import BlueCircles from "../../ImgS/blueCircles.png";
import RdMapBoard from "../../ImgS/RdMapBoard1.png";
import Ungli from "../../ImgS/ungli.png";
const Hamburger =
  "https://rentblob.blob.core.windows.net/template/fashion-deck/hamburgerImg.png";
const LeviRed =
  "https://rentblob.blob.core.windows.net/template/fashion-deck/LeviRtxt.png";
const LeviWhite =
  "https://rentblob.blob.core.windows.net/template/fashion-deck/LeviWtxt.png";
const Lcircle =
  "https://rentblob.blob.core.windows.net/template/fashion-deck/Lcircle.png";
const Rcircle =
  "https://rentblob.blob.core.windows.net/template/fashion-deck/Rcircle.png";
const uspTxt =
  "https://rentblob.blob.core.windows.net/template/fashion-deck/uspTxt.png";
const Vect1 =
  "https://rentblob.blob.core.windows.net/template/fashion-deck/uspVect1.png";

// const usp6 =
//   "https://rentblob.blob.core.windows.net/template/fashion-deck/usp6.png";
// const usp7 =
//   "https://rentblob.blob.core.windows.net/template/fashion-deck/usp7.png";
// const usp8 =
//   "https://rentblob.blob.core.windows.net/template/fashion-deck/usp8.png";




const OurAdvantageComp = ({ navID }) => {

  const [county, setCounty] = useState(0);
  const imgArr=[usp0,usp1,usp2,usp3,usp4,usp5,usp6,usp7];
  const array1 = Array.from({ length: 3 }, (_, index) => `Item ${index + 1}`);

  const [count,setCount]=useState(0);
  const [count1,setCount1]=useState(0);

  useEffect(()=>{
    setTimeout(()=>{
        if(count1===0){
            setCount1(1);
        }
        if(count === 3){
          setCount(4);
        }
    },3000)
 
    if(navID!==3){
    setCount(0);
    setCount1(0);
    }
  })
  useEffect(()=>{
    setTimeout(()=>{
      if(count1 ===2){
      setCount(1);
      }
    },1000)
  },[count1])

  
  return (
    <div className="our-advan-main-container">
    <div className="oa-mask-layer" style={{opacity:count1 >=2 && "0",zIndex:count >=1 && 0}} onClick={()=>{setCount1(count1+1)}}>
        <h1 className="oa-mask-heading">OUR <span>ADVANTAGES</span></h1>
        <img className="ungli" src={Ungli} alt="" style={{transform:count1 >=1 && "translate(-45%,-50%) scale(1)"}} />
    </div>
    <div className='roadmap-main-container' style={{opacity:count>=4 && 0,zIndex:count>=4 && "1"}} onClick={()=>{
      if(count<3){
        setCount(count + 1)
    }}}>
      <div className="black-parda-rm" style={{background:count>=3 && "rgba(0,0,0,0)"}}></div>
      <img className='road' src={Road} alt="" style={{transform: count >= 3 && "translate(-52%,60%) scale(1)"}} />
      <img className="arrows-rd" src={ArrowsRd} alt="" style={{transform: count >= 3 && "translate(-50%,80vh) scale(0)"}} />
      <img className="rd-bg2" src={RdMapBg2} alt="" />
      <img className="blueCircles" src={BlueCircles} alt="" />
      {/* <img className="bt-most-arr" src={BtmostArr} alt="" style={{opacity:count>=4 && 1}} /> */}
      <div className="grand-launch-cont" style={{transform: count >= 3 && "translate(-52%,-50%) scale(1)"}}>
      <img className="rdmap-board" src={RdMapBoard} alt="" />
       
      </div>
      {/* <img className="l-building" src={Lbuilding} alt="" style={{transform:count === 2 ? "translate(-10%,10%) rotate(5deg)" : count === 3 ? "translate(-7%,18%) scale(1.05) rotate(5deg)" : count === 4 && "translate(-97%,118%) scale(1.05) rotate(5deg)"}}/>
      <img className="r-building" src={Rbuilding} alt="" style={{transform:count === 2 ? "translate(10%,10%) rotate(-5deg)" : count === 3 ? "translate(7%,18%) scale(1.05) rotate(-5deg)" : count === 4 && "translate(97%,118%) scale(1.05) rotate(-5deg)"}} /> */}
      <div className="rm-text-cont" style={{transform:count === 1 ? "translate(-50%,100%) scale(1)" : count >=2 && "translate(-50%,300%) scale(1)",opacity:count>=1 && 1}}>
        <div className="feb-txt">
        <div className="rm-circle">
            <div className="rm-circle-inner">
            1</div>
            </div>
          <div className="rm-para-container">
          <p>Outdated Databases:Millions of Entries Are Standard Now; They Offer No Competitive Edge.</p>
          </div>
        </div>
        <div className="march-txt">
          <div className="rm-circle">
            <div className="rm-circle-inner">
            2</div>
            </div>
            <div className="rm-para-container">
          <p>Antiquated Pricing:Relying on Reverse Auctions shows a lack of  innovative Strategies.</p>
          </div>
        </div>
        <div className="jun-txt">
        <div className="rm-circle">
            <div className="rm-circle-inner">
            3</div>
            </div>
            <div className="rm-para-container">
          <p>Surface-level Digitalization:Merely Digitizing vendor info isn't enough; it adds little value.</p>
          </div>
        </div>
      </div>
      <div className="rm-text-cont" style={{transform:count === 2 ? "translate(-50%,200%) scale(1)" : count >=3 && "translate(-50%,600%) scale(1)",opacity:count>=2 && 1}}>
        <div className="feb-txt">
        <div className="rm-circle">
            <div className="rm-circle-inner">
            4</div>
            </div>
          <div className="rm-para-container">
          <p>Lacking Features:No solution for contract authoring or Performance management, Just payment processing.</p>
          </div>
        </div>
        <div className="march-txt">
          <div className="rm-circle">
            <div className="rm-circle-inner">
            5</div>
            </div>
            <div className="rm-para-container">
          <p>No AI or ML: Built 15 -20 years ago with old tech. It's time for a change!</p>
          </div>
        </div>
      </div>
      {/* <div className="rm-text-cont" style={{transform:count === 3 ? "translate(-50%,100%) scale(1)" : count >=4 && "translate(-50%,300%) scale(1)",opacity:count>=3 && 1}}>
        <div className="feb-txt">
        <div className="rm-circle">
            <div className="rm-circle-inner">
            Feb</div>
            </div>
          <div className="rm-para-container">
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus iste quibusdam!</p>
          </div>
        </div>
        <div className="march-txt">
          <div className="rm-circle">
            <div className="rm-circle-inner">
            Mar</div>
            </div>
            <div className="rm-para-container">
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus iste quibusdam!</p>
          </div>
        </div>
        <div className="jun-txt">
        <div className="rm-circle">
            <div className="rm-circle-inner">
            Jun</div>
            </div>
            <div className="rm-para-container">
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus iste quibusdam!</p>
          </div>
        </div>
      </div> */}
      <img className='board22' src={Board22} alt="" 
    //   onClick={()=>{setCount(1)}}  
        style={{transform:count === 1 ? "translate(-7vw,0%) scale(1)" :count === 2 ? " translate(-12vw,65%) scale(0.4)" : count >=3 && "translate(-129%,125%) scale(0.4)",filter:count >=2 && "blur(5px)"}}/>
      <img className='board23' src={Board23} alt="" 
    //   onClick={()=>{setCount(2)}} 
      style={{transform:count === 2 ? "translate(10vw,-2vw) scale(1)" : count >=3 && "translate(129%,125%) scale(0.4)",filter:count === 2 && "blur(0px)",opacity:count >=1 && 1}}/>
      {/* <img className='board24' src={Board24} alt="" 
    //   onClick={()=>{setCount(3)}}  
      style={{transform:count === 2 ? "translate(140%,-60%) scale(0.2)"  : count >=3 && "translate(-200%,200%) scale(1)",filter:count >=3 && "blur(0px)",opacity:count>=2 && "1"}} /> */}
      {/* <img className='board25' src={Board25} alt="" onClick={()=>{setCount(4)}} style={{transform:count ===3 ? "translate(-145%,-65%) scale(0.3)" :count>=4 && "translate(125%,255%) scale(0.3)", opacity:count>=3 && 1}} /> */}
    </div>
    <div className="usp-main-container" style={{opacity:count>=4 && 1}}>
    <img className="oa-Bg" src={Bg} alt="" />
    <div className="usp-subcontainer">

        <h1 className="oa-heading">Empowering <span>FUTURES</span> with FTPL!</h1>
        <div className="usp-contentBox-copy1">
          <img className="usp-vect1" src={Vect1} alt="" />
        </div>
        <div className="usp-contentBox">
          <div className="usp-contentBox-p1">
          {array1.map((_,idx)=>{

            return(
                <div
                key={idx}
              className="usp-c1"
              onClick={() => {
                setCounty(idx+1);
              }}
              style={{
                backgroundColor: county === (idx + 1) && "white",
              }}
            >
              <img className="levi-white" src={FTPLeftB} alt="" />
              <img
                className="levi-red"
                src={FTPLeft}
                alt=""
                style={{ opacity: county === (idx + 1) && 0 }}
              />
              <img className="l-circle" src={Lcircle} alt="" />
              <img
                className={idx === 0 ? "usp-D1" : idx === 2 ? "usp-D3" : undefined}
                src={idx ===0 ? uspD1 : idx === 2 ? uspD3 :undefined}
                alt=""
                style={{ opacity: county === (idx + 1) && 1 }}
              />
              <div
                className="usp-innermost-box"
                style={{
                  borderColor: county === (idx + 1) && "#185BC3",
                  color: county === (idx + 1) && "#185BC3",
                }}
              >
                <h2 style={{color: county === (idx + 1) && "#185BC3"}}>{(idx+1 === 1) ? "Automated Contract Precision : No more manual errors! FTPL ensures flawless contract creation" : (idx +1 === 2) ? "Innovative cost efficiency: Break norms! FTPL finds savings through optimized contracts" : (idx +1 === 3) && "Real-time contract transparency: Stay clear and updated! Track contracts live, from organization to individual levels"}</h2>
              </div>
            </div>
            )

          })
          }
         
          
          </div>
          <div className="usp-contentBox-p2">
          {imgArr.map((val,idx)=>{
            return(
                <img
                key={idx}
              className="usp-imgs"
              src={val}
              alt=""
              style={{ opacity: county === idx && 1 }}
            />
            )
          })}

          <div
              className="usp-c1e"
              onClick={() => {
                setCounty(4);
              }}
              style={{
                backgroundColor: county === 4 && "white",
              }}
            >
              <img className="levi-whitee" src={FTPLBotB} alt="" />
              <img
                className="levi-rede"
                src={FTPLBot}
                alt=""
                style={{ opacity: county === 4 && 0 }}
              />
              <img className="l-circlee" src={BottomC} alt="" />
              {/* <img
                className="usp-D4e"
                src={uspD4}
                alt=""
                style={{ opacity: county === 4 && 1 }}
              /> */}
              <div
                className="usp-innermost-boxe"
                style={{
                  borderColor: county === 4 && "#185BC3",
                  color: county === 4 && "#185BC3",
                }}
              >
                <h2 style={{color: county === 4 && "#185BC3"}}>Dynamic dashboards: Dynamic Dashboards with daily data upload via Middleware</h2>
              </div>
            </div>
          </div>
          <div className="usp-contentBox-p3">
          {array1.map((_,idx)=>{

return(
    <div
    key={idx}
              className="usp-c3"
              onClick={() => {
                setCounty((array1.length + 2 +idx));
              }}
              style={{
                backgroundColor: county === (array1.length + 2 + idx) && "white",
              }}
            >
              <img className="levi-white" src={FTPRightB} alt="" />
              <img
                className="levi-red"
                src={FTPRight}
                alt=""
                style={{ opacity: county === (array1.length + 2 + idx) && 0 }}
              />
              <img className="r-circle" src={Rcircle} alt="" />
              <img
                className={idx ===0 ? "usp-D5" : idx === 2 ? "usp-D7" : undefined}
                src={idx === 0 ? uspD5 :idx ===2 ? uspD7 : undefined}
                alt=""
                style={{ opacity: county === (array1.length + 2 + idx) && 1 }}
              />
              <div
                className="usp-innermost-box"
                style={{
                  borderColor: county === (array1.length + 2 +idx) && "#185BC3",
                  color: county === (array1.length + 2 +idx) && "#185BC3",
                }}
              >
                <h2 style={{color:county === (array1.length + 2 + idx) && "#185BC3"}}>{idx === 0 ? "Dynamic KPI Mastery: Elevate service excellence! Access tailored KPIS For peak performance" : idx === 1 ? "Seamless renewal simplification : simplify decisions! FTPL Automates renewals for efficiency" : idx === 2 && "Precision payment automation: Embrace accuracy! calculates KPI Failure Penalties Pre-Payment"}</h2>
              </div>
            </div>
)

})
}
    
          </div>
          
        </div>
        <div className="usp-contentBox-copy">
          <img className="usp-vect1" src={Vect1} alt="" />
        </div>
      </div>
    </div>
     </div>
  );
};

export default OurAdvantageComp;



