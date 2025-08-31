import React, { useEffect } from 'react'

export default function DrumPad(props) {
    const {playSoundOnClick} = props;
    const drumPads = [
        {
            key: "Q",
            name: "Heater-1",
            url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3"
        },
        {
            key: "W",
            name: "Heater-2",
            url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3"
        },
        {
            key: "E",
            name: "Heater-3",
            url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3"
        },
        {
            key: "A",
            name: "Heater-4",
            url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3"
        },
        {
            key: "S",
            name: "Clap",
            url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3"
        },
        {
            key: "D",
            name: "Open-HH",
            url: "https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3"
        },
          {
            key: "Z",
            name: "Kick-n'-Hat",
            url: "https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3"
        },
        {
            key: "X",
            name: "Kick",
            url: "https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3"
        },
        {
            key: "C",
            name: "Closed-HH",
            url: "https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3"
        }        
    ]

    const handleClick = (key, name)=>{
        playSoundOnClick(key, name);
    }

    useEffect(()=>{
        //click a key on keyboad to play sound
        const handleKeyDown = (event)=>{
            const pressedKey = event.key.toUpperCase();
            const pressedPad = drumPads.find((pad)=>{
                return pad.key === pressedKey;
            })
            if(pressedPad){
                playSoundOnClick(pressedKey,pressedPad.name);
            }
        }
        document.addEventListener("keydown",handleKeyDown);
        return ()=>{
            document.removeEventListener("keydown",handleKeyDown);
        }
    },[playSoundOnClick])
  return (
    <div className='container p-3 my-3' style={{maxWidth: "500px",backgroundColor: "#e8eaecff", borderRadius: "10px"}}>
        <div className="row g-0 justify-content-center">
      {drumPads.map((pad)=>{
        return (
            <div className='col-4 mb-3 d-flex justify-content-center' key={pad.key}>

            <div className='drum-pad btn btn-secondary btn-lg' style={{ width: "130px", height: "80px", fontSize: "2rem", display: "flex", alignItems: "center", justifyContent: "center" }} id={pad.name} key={pad.key} onClick={()=>{handleClick(pad.key, pad.name)}} tabIndex={"0"}>
                {pad.key}
                <audio className='clip' id={pad.key} src={pad.url} />
            </div>
            </div>

        )
      })}
      </div>
    </div>
  )
}
