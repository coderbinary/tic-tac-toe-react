import { useState } from "react"

export const Form = (props)=>{
  const[choice,setChoice]=useState("X")
  const[player1,setPlayer1]=useState("")
  const[player2,setPlayer2]=useState("")

  const handleSubmit = (e)=>{
    e.preventDefault()
    props.fill({
      player1:player1,
      player2:player2,
      playerChoices:{1:choice, 2:choice==="X"?"O":"X"},
      formFilled:true
    })
  }

  const handleReset = ()=>{
    setPlayer1("")
    setPlayer2("")
    setChoice("X")
  }

  return(
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div className="playerOneName">
          <label htmlFor="playerone">Enter Player1 Name:</label>
          <input type="text" name="playerOneName" id="playerone" value={player1} onChange={(e)=>setPlayer1(e.target.value)} />
        </div>
        <div className="playerTwoName">
          <label htmlFor="playertwo">Enter Player2 Name:</label>
          <input type="text" name="playertwoName" id="playertwo" value={player2} onChange={(e)=>setPlayer2(e.target.value)} />
        </div>
        <div className="playerchoice">
          <p>Player1 Choice:</p>
          <label>
            <input
              type="radio"
              name="option"
              value="X"
              checked={choice === "X"}
              onChange={(e) => setChoice(e.target.value)}
            />
            X
          </label>

          <label>
            <input
              type="radio"
              name="option"
              value="O"
              checked={choice === "O"}
              onChange={(e) => setChoice(e.target.value)}
            />
            O
          </label>
        </div>
        <div className="btn-group">
          <button type="button" onClick={()=>{props.fill(f=>({...f,formFilled:false}));props.gameStart(false)}}>Cancel</button>
          <button type="button" onClick={handleReset}>Reset</button>
          <button type="submit">Play</button>
        </div>
      </form>
    </div>
  )
}