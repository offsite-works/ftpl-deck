import React from 'react';

//styles
import './team-card.scss';

export default function TeamCard({
    ID,
    TeamCardID,
    HiddenLayer,
    Name,
    Designation,
    Details,
    ProImg,

}) {
    return (
        <div className="team-card-main-container">

            <div className="team-member-name-div">
                <p className="name-text"
                    style={{
                        transform: ID === TeamCardID && 'scale(1.2) rotate(-90deg)'
                    }}
                >
                    <span className="name-one"
                        style={{
                            clip: HiddenLayer && 'rect(0vw, 55vh, 6vw, 0vw)',
                        }}
                    >{Name}</span>
                    <span className="name-two">{Name}</span>

                </p>
            </div>
            <div className="right-content-div"
                style={{
                    transform: ID === TeamCardID && 'translateX(0vw)',
                    transition: ID !== TeamCardID && '0s ease-in-out 1.5s'

                }}
            >
                <div className="profile-img-div">
                    <div className="rectangle-div">
                        <img src={ProImg} alt="" className="profile-picture" />
                    </div>
                </div>

                <div className="details-div">
                    <p className="heading-text">{Designation}</p>
                    <p className="content-text">
                        {Details}
                    </p>
                </div>

            </div>

        </div >
    )
}
