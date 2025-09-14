// eslint-disable-next-line
import React, { useEffect, useState } from "react";

//styles
import "./join-us-comp.scss";

//imgs
import tyMainImg from "../../img/thank-you/ty-main-img.png";
import tyBarsImg from "../../img/thank-you/ty-bars.png";
import ftplLogo from "../../img/thank-you/ftpl-logo.png";
import tyAnimBox from "../../img/thank-you/ty-anim-box.png";
import tyAnimWave from "../../img/thank-you/ty-anim-wave.png";
import tyBoxes from "../../img/thank-you/ty-boxes.png";
import tyDetail from "../../img/thank-you/ty-detail-box.png";
import tyMobileImg from "../../img/thank-you/ty-mobile-img.png";
import tyMobileImg2 from "../../img/thank-you/ty-mobile-img-2.png";
import tyShake from "../../img/thank-you/ty-shake.png";
import tyCalendly from "../../img/thank-you/calendly.png";
import tyGforms from "../../img/thank-you/gforms.png";


export default function JoinUsComp({ navID }) {

     // states
     const [show, setShow] = useState(false);

     // functions
     // useEffect(() => {
     //      setTimeout(() => {
     //           setShow(true);
     //      },3000);
     // },[show]);

     navID === 7 && setTimeout(() => {
          setShow(true);
     }, 1800);



     return (
          <div className="thankyou-main-container"  >

               <p className="ty-main-txt-1">Thanks</p>
               <p className="ty-main-txt-2">For Your Time</p>

               <img className="ty-main-img" src={tyMainImg} alt="" />
               <img className="ty-bars-img" src={tyBarsImg} alt="" />
               <img className="ftpl-logo" src={ftplLogo} alt="" />
               <img className="ty-anim-box" src={tyAnimBox} alt=""
                    style={{
                         rotate: navID === 7 ? '5deg' : '',
                         scale: navID === 7 ? '1.1' : '1.3'
                    }}
               />

               <img className="ty-boxes" src={tyBoxes} alt=""
                    style={{
                         rotate: navID === 7 ? '32deg' : '',
                         scale: navID === 7 ? '1.1' : '1.3'
                    }}
               />
               <img className="ty-anim-wave" src={tyAnimWave} alt=""
                    style={{
                         transform: navID === 7 ? 'translate(10%)' : 'translate(-40%)'
                    }}
               />

               <div className="ty-left-div"
                    style={{
                         transform: navID === 7 ? 'translate(84%)' : ''
                    }}
               >

                    <img className="ty-detail" src={tyDetail} alt="" />

                    <p className="ty-left-div-txt-1">Click here to Schedule a meeting</p>


                    <div className="ty-left-logo-div-1">
                         <p className="ty-left-calendly-txt">Schedule <span style={{ fontWeight: '700', fontFamily: 'inherit' }}>A Meeting</span></p>
                         <img className="ty-calendly" src={tyCalendly} alt="" />
                    </div>
                    <div className="ty-left-logo-div-2">
                         <p className="ty-left-gforms-txt">Contact <span style={{ fontWeight: '700', fontFamily: 'inherit' }}>Us</span></p>
                         <img className="ty-gforms" src={tyGforms} alt="" />
                    </div>

               </div>

               <div className="ty-right-div"
                    style={{
                         transform: navID === 7 ? 'translateY(0%)' : ''
                    }}
               >

                    <img className="ty-mobile-img" src={tyMobileImg} alt=""
                         style={{
                              transform: navID === 7 ? ' scale(1.1)' : '',
                              // filter: show ? 'blur(2px)' : ''
                         }}
                    />

                    <img className="ty-mobile-img second-img" src={tyMobileImg2} alt=""
                         style={{
                              transform: navID === 7 && show ? 'translate(2%,-1%) scale(1.15)' : navID === 7 ? ' scale(1.1)' : '',
                              backdropFilter: show ? 'blur(2px)' : ''

                    }}
               />

               </div>

               <img className="ty-shake" src={tyShake} alt="" />

          </div>
     )
}