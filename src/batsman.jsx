import { useState } from "react"

export default function Batsman() {
 
  const [runs, setRans] = useState(0);
  const [sixs, setSixs] = useState(0);
  const [fours, setFours] = useState(0);

  const batsmanStyle = {
    border: '2px solid red'
  }
  const batStyle = {
    border: '2px solid green'
  }

  const singelUpdate = () => {
    const addSingel = runs + 1;

    setRans(addSingel)
  }

    const sixUpdate = () => {
      const addSix = runs + 6;
      const sixCount = sixs + 1;
      setSixs(sixCount);
      setRans(addSix);
  }

  const fourUpdate = () => {
    const addFour = runs + 4;
    const fourCount = fours + 1;
    setFours(fourCount);
    setRans(addFour);
  }
 
  // const OutUpdate = () => {
  //   const outBatter = runs + { out };
  //   setRans(outBatter);
  // }

    return (
      <div style={batStyle}>
        <h1>Batsman History</h1>
        <p style={batsmanStyle}>Batsman Name : { }</p>
        {
           runs > 50 && <h3>Congratulations on scoring a half-century.</h3>
        }
        <p style={batsmanStyle}>Batsman Run : {runs}</p>
        <p>Six Conunt : {sixs}</p>
        <p>Four Count : { fours}</p>
        <button onClick={singelUpdate}>Singel</button>
        <button onClick={sixUpdate}>6</button>
        <button onClick={fourUpdate}>4</button>
        {/* <button onCanPlay={OutUpdate}>out</button> */}
        
    </div>
   )
  
}


