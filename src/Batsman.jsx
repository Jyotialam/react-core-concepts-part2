import { useState } from "react";

export default function Batsman() {
  //css
  const batsmanStyle = {
    border: "5px solid yellow",
    margin: "10px",
    padding: "10px",
    borderRadius: "20px",
  };
  //import useSet
  const [runs, setRuns] = useState(0);

  //useSet for Count fours
  const [fours, setFours] = useState(0);
  //useSet for count Sixes
  const [sixes, setSixes] = useState(0);

  //single run ----->function
  const handleSingle = () => {
    const updateRuns = runs + 1;
    setRuns(updateRuns);
  };
  //Fourth run ----->function
  const handleFourth = () => {
    const updatedRuns = runs + 4;
    setRuns(updatedRuns);
    //set fours counter
    const updatedFours = fours + 1;
    setFours(updatedFours);
  };
  //Sixth run ----->function
  const handleSixth = () => {
    const updatedRuns = runs + 6;
    setRuns(updatedRuns);
    //set sixes counter
    const updatedSixes = sixes + 1;
    setSixes(updatedSixes);
  };

  //returns
  return (
    <div style={batsmanStyle}>
      <h3>Player: Bangladeshi Batsman</h3>
      <p>
        <small>Fours: {fours}</small>
      </p>
      <p>
        <small>Sixes: {sixes}</small>
      </p>

      {runs > 50 && <p>Your score: 50</p>}

      <h1>Score: {runs} </h1>
      <button onClick={handleSingle}>Single</button>
      <button onClick={handleFourth}>Four</button>
      <button onClick={handleSixth}>Six</button>
    </div>
  );
}
