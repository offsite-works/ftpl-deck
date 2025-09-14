import React, { useEffect, useState } from "react";

//styles
import "./welcome-comp.scss";

// imgs
import logoImg from '../../img/home/ftpl-logo.png';
import maskCircle from '../../img/home/mask-circle.png';
import bgImg from '../../img/home/bg-frame-mask.png';
import circleBall from '../../img/home/circle-ball.png';
import frame from '../../img/home/Frame1171276678.png';
import automateText from '../../img/home/automate-text.png';

export default function WelcomeComp(props) {

    const [onLoadState, setOnLoadState] = useState(false)
    useEffect(() => {
        setTimeout(() => {
            setOnLoadState(true)
        }, 500);
    }, [])
    const [coords, setCoords] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleWindowMouseMove = event => {
            setCoords({
                x: event.clientX,
                y: event.clientY,
            });
        };
        window.addEventListener('mousemove', handleWindowMouseMove);

        return () => {
            window.removeEventListener(
                'mousemove',
                handleWindowMouseMove,
            );
        };
    }, []);


    return (
        <div className="welcome-comp-main-container" >
            <img src={logoImg} alt="" className="logo-img" />

            <div className="bg-mask-img-container"
                style={{
                    maskImage: `url(${maskCircle})`,
                    WebkitMaskImage: `url(${maskCircle})`,
                    WebkitMaskPosition: `${coords.x - 230}px ${(coords.y - 220)}px`,

                }}
            >
                <img src={circleBall} alt="" className="circle-ball-img"
                    style={{
                        left: `${coords.x - 220}px`,
                        top: `${(coords.y - 220)}px`,

                    }}
                />

                <img src={bgImg} alt="" className="bg-mask-img" />
            </div>

            <div className="left-section">

                <div className="content-section">
                    <div className="text-content-one">
                        <p className="para-one">
                            <span className="span1">FTPL:</span> Innovating vendor
                        </p><br />
                        <p className="para-two">Journeys where you can <span className="span1">navigate</span></p><br />
                        <p className="para-three"><span className="fcolor-span">Risk, Compliance</span> & <span className="fcolor-span">Kpi's</span> <span className="span1">with Flair.</span></p>
                    </div>

                    <div className="text-content-two">
                        <p className="para-one"
                            style={{
                                clip: onLoadState && 'rect(0px, 40vw, 4vw, 0px)'
                            }}
                        >
                            <span className="span1">FTPL:</span> Innovating vendor
                        </p><br />
                        <p className="para-two"
                            style={{
                                clip: onLoadState && 'rect(0px, 40vw, 4vw, 0px)',
                                transitionDelay: onLoadState && '1s'

                            }}
                        >Journeys where you can <span className="span1">navigate</span></p><br />
                        <p className="para-three"
                            style={{
                                clip: onLoadState && 'rect(0px, 40vw, 4vw, 0px)',
                                transitionDelay: onLoadState && '2s'

                            }}
                        ><span className="fcolor-span">Risk, Compliance</span> & <span className="fcolor-span">Kpi's</span> <span className="span1">with Flair.</span></p>
                    </div>

                </div>

            </div>
            <div className="right-section">
                <div className="card-container">
                    <img src={automateText} alt="" className="automate-text-img" />
                    <img src={frame} alt="" className="bg-frame" />
                    <div className="left-side"
                        style={{
                            transform: onLoadState && 'scale(1.14)',
                            boxShadow: onLoadState && '0px 0px 20px #1F65BC',
                            transitionDelay: onLoadState && '2.5s',
                        }}
                    >
                        <img src={frame} alt="" className="frame-img" />

                    </div>
                    <div className="right-side"
                        style={{
                            opacity: onLoadState && '0',
                            // boxShadow: onLoadState && '0px 0px 20px #1F65BC',
                            transitionDelay: onLoadState && '2.5s'

                        }}
                    >
                        <img src={frame} alt="" className="frame-img" />

                    </div>


                </div>
            </div>



        </div>
    );
}