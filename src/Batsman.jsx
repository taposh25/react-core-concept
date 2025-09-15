import { useState } from "react"

export default function Batsman() {
    let [runs, setRun] = useState(0);
    let [sixes, setSix]= useState(0);

    const singleHandle = () => {
        const updatedRun = runs + 1 ;
        setRun(updatedRun);
    }

    const handleSix =() =>{
        const updatedRun = runs + 6;
            const updatedSix = sixes + 1;
        setSix(updatedSix);
        setRun(updatedRun);
    }

    const handleFour = () =>{
        const updatedRun = runs + 4;
        setRun(updatedRun);
    }

    
    return(
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p><small>Six Count: {sixes}</small></p>

            {
                runs > 50 && <p>Your score: 50</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={singleHandle}>single</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>six</button>
        </div>
    )
}