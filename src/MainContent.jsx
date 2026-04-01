import { useState } from "react";
const Draw = (props) =>{
  const reset = ()=>{
    props.resetBoard({1:"",2:"",3:"",4:"",5:"",6:"",7:"",8:"",9:"",filled:0})
    props.resetPlayer({current:"1",previous:"2"})
    props.resetWinner({gotWinner:false,winnerCells:[]})
  }
  const quit = () =>{
    reset();
    props.fillForm({player1 : "",player2:"",playerChoices:{1:"",2:""},formFilled:false})
    props.startGame(false)
  }
  return (
    <div className="draw">
      <p>Draw!!!</p>
      <div className="draw-btns">
        <button onClick={reset}>New Game</button>
        <button onClick={quit}>Quit Game</button>
      </div>
    </div>
  )
}
const Winner = (props) => {
  const reset = ()=>{
    props.resetBoard({1:"",2:"",3:"",4:"",5:"",6:"",7:"",8:"",9:"",filled:0})
    props.resetPlayer({current:"1",previous:"2"})
    props.resetWinner({gotWinner:false,winnerCells:[]})
  }
  const quit = () =>{
    reset();
    props.fillForm({player1 : "",player2:"",playerChoices:{1:"",2:""},formFilled:false})
    props.startGame(false)
  }
  return (
    <div className="winner">
      <p>{props.winningPlayer === "1" ? props.formData.player1 : props.formData.player2} Won!!!</p>
      <div className="winner-btns">
        <button onClick={reset}>New Game</button>
        <button onClick={quit}>Quit Game</button>
      </div>
    </div>
  )
}
export const MainContent = ({formData,fillForm,startGame}) => {
  const [board,setCellBoard] = useState({1:"",2:"",3:"",4:"",5:"",6:"",7:"",8:"",9:"",filled:0})
  const [player,setPlayer] = useState({current:"1",previous:"2"})
  const [winner,setWinner] = useState({gotWinner:false,winnerCells:[]})
  const checkWinner = () =>{
    if(board["1"] === board["2"] && board["2"] === board["3"] && board["3"] !== ""){
      setWinner({...winner,gotWinner : true, winnerCells : [1,2,3]})
    }else if(board["4"] === board["5"] && board["5"] === board["6"] && board["6"] !== ""){
      setWinner({...winner,gotWinner : true, winnerCells : [4,5,6]})
    }else if(board["7"] === board["8"] && board["8"] === board["9"] && board["9"] !== ""){
      setWinner({...winner,gotWinner : true, winnerCells : [7,8,9]})
    }else if(board["1"] === board["4"] && board["4"] === board["7"] && board["7"] !== ""){
      setWinner({...winner,gotWinner : true, winnerCells : [1,4,7]})
    }else if(board["2"] === board["5"] && board["5"] === board["8"] && board["8"] !== ""){
      setWinner({...winner,gotWinner : true, winnerCells : [2,5,8]})
    }else if(board["3"] === board["6"] && board["6"] === board["9"] && board["9"] !== ""){
      setWinner({...winner,gotWinner : true, winnerCells : [3,6,9]})
    }else if(board["1"] === board["5"] && board["5"] === board["9"] && board["9"] !== ""){
      setWinner({...winner,gotWinner : true, winnerCells : [1,5,9]})
    }else if(board["3"] === board["5"] && board["5"] === board["7"] && board["7"] !== ""){
      setWinner({...winner,gotWinner : true, winnerCells : [3,5,7]})
    }else{
      return;
    }
  }
  if(!winner.gotWinner){
    checkWinner();
  }
  const click = (cellNo) =>{
    if(board[cellNo] === "" && !winner.gotWinner){
      setCellBoard({...board, [cellNo]:formData.playerChoices[player.current],filled:board.filled + 1})
      if(player.current === "1"){
        setPlayer({...player,current:"2",previous:"1"})
      }else{
        setPlayer({...player,current:"1",previous:"2"})
      }
    }else{
      return;
    }
  }
  return (
    <div className='game'>
      {winner.gotWinner ? <Winner startGame={startGame} fillForm={fillForm} formData={formData} winningPlayer={player.previous} resetBoard={setCellBoard} resetPlayer={setPlayer} resetWinner={setWinner}/> : board.filled === 9 ? <Draw startGame={startGame} fillForm={fillForm} resetBoard={setCellBoard} resetPlayer={setPlayer} resetWinner={setWinner}/> : null}
      <p className='players player-one'>{formData.player1}: {formData.playerChoices["1"]}</p>
      <div className='board'>
        {winner.winnerCells.includes(1) ? <button onClick={()=>click(1)} className="cell winning-cell">{board["1"]}</button> : <button onClick={()=>click(1)} className="cell">{board["1"]}</button>}
        {winner.winnerCells.includes(2) ? <button onClick={()=>click(2)} className="cell winning-cell">{board["2"]}</button> : <button onClick={()=>click(2)} className="cell">{board["2"]}</button>}   
        {winner.winnerCells.includes(3) ? <button onClick={()=>click(3)} className="cell winning-cell">{board["3"]}</button> : <button onClick={()=>click(3)} className="cell">{board["3"]}</button>}
        {winner.winnerCells.includes(4) ? <button onClick={()=>click(4)} className="cell winning-cell">{board["4"]}</button> : <button onClick={()=>click(4)} className="cell">{board["4"]}</button>} 
        {winner.winnerCells.includes(5) ? <button onClick={()=>click(5)} className="cell winning-cell">{board["5"]}</button> : <button onClick={()=>click(5)} className="cell">{board["5"]}</button>} 
        {winner.winnerCells.includes(6) ? <button onClick={()=>click(6)} className="cell winning-cell">{board["6"]}</button> : <button onClick={()=>click(6)} className="cell">{board["6"]}</button>} 
        {winner.winnerCells.includes(7) ? <button onClick={()=>click(7)} className="cell winning-cell">{board["7"]}</button> : <button onClick={()=>click(7)} className="cell">{board["7"]}</button>} 
        {winner.winnerCells.includes(8) ? <button onClick={()=>click(8)} className="cell winning-cell">{board["8"]}</button> : <button onClick={()=>click(8)} className="cell">{board["8"]}</button>} 
        {winner.winnerCells.includes(9) ? <button onClick={()=>click(9)} className="cell winning-cell">{board["9"]}</button> : <button onClick={()=>click(9)} className="cell">{board["9"]}</button>}  
      </div>
      <p className='players player-two'>{formData.player2}: {formData.playerChoices["2"]}</p>
    </div>
  );
}