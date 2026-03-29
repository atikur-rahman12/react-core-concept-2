import { useState } from "react";

export default function Player() {
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);
  const [fours, setFours] = useState(0);

  const playerStyle = {
    border: "2px solid aqua",
    margin: "10px 260px 10px 260px",
    padding: "20px",
    borderRadius: "10px",
  };

  const btnStyle = {
    marginLeft: "10px",
    marginRight: "10px",
  };

  const handleSingle = () => {
    const updatedRuns = runs + 1;
    setRuns(updatedRuns);
  };

  const handleFours = () => {
    const updateFours = fours + 1;
    const updatedRuns = runs + 4;
    setRuns(updatedRuns);
    setFours(updateFours);
  };

  const handleSixes = () => {
    const updateSixes = sixes + 1;
    const updatedRuns = runs + 6;
    setRuns(updatedRuns);
    setSixes(updateSixes);
  };

  return (
    <div style={playerStyle}>
      <h3>Player : Bangladeshi Batsman</h3>
      <p>
        <small>
          Four : {fours} Six : {sixes}
        </small>
      </p>
      {runs > 100 && <p>Congratulation You Run Is : 100</p>}
      <h1>Score : {runs}</h1>
      <button onClick={handleSingle}>Singles</button>
      <button onClick={handleFours} style={btnStyle}>
        Fours
      </button>
      <button onClick={handleSixes}>Sixes</button>
    </div>
  );
}
