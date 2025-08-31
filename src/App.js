import logo from './logo.svg';
import './App.css';
import DrumPad from './components/DrumPad';
import { useState } from 'react';
import Display from './components/Display';

function App() {
  const[display, setDisplay] = useState("Sound name")
  // clicking on a key pad on the screen should play the sound and display the name of the sound on the screen.
  const playSoundOnClick = (key, name)=>{
    const audio = document.getElementById(key);
    if(audio){
      audio.currentTime = 0;
      audio.play();
      setDisplay(name);
    }
  }
  return (
    <div id="drum-machine">
      <div id="display" className="d-flex justify-content-center align-items-center mb-3" style={{minHeight: "50px"}}>
        <Display display={display}/>
      </div>
      <DrumPad playSoundOnClick={playSoundOnClick}/>
    </div>
  );
}

export default App;
