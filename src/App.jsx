import { useState } from 'react'
import './App.css'
import { MainContent } from './MainContent'
import { Form } from './Form'
const Header = () => {
  return <p className='heading'>TIC TAC TOE</p>
}
const Footer = () => {
  return <p className='footer'>© 2026 Coder Binary</p>
}
const Starter = (props)=>{
  return (
    <div className='starter'>
      <button onClick={()=>props.gameStarter(true)}>Start Game</button>
    </div>
  )
}
export const App = () =>{
  const [hasGameStarted,startGame] = useState(false)
  const [formData, fillForm] = useState({player1 : "",player2:"",playerChoices:{1:"",2:""},formFilled:false})
  return (
    <div className='app'>
      { hasGameStarted? 
      formData.formFilled ? <><Header/><MainContent startGame={startGame} fillForm={fillForm} formData={formData}/><Footer/></> : <Form gameStart={startGame} fill={fillForm}/>
       : <Starter gameStarter={startGame}/>}
    </div>
  );
}