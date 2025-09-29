// import reactLogo from './assets/react.svg'
import './App.css'
import { CurrencyConverter } from './components/labs/CurrencyConverter/CurrencyConverter'
import { TicTacToe } from './components/labs/TicTacToe/TicTacToe.jsx'
import { ReusableFooter } from './components/labs/ReusableFooter/ReusableFooter.jsx'
import { MoodBoard } from './components/labs/MoodBoard/MoodBoard.jsx'
import { ColorPicker } from './components/labs/ColorPicker/ColorPicker.jsx'
import { OTPGenerator } from './components/labs/OTPGenerator/OTPGenerator.jsx'
import { EventRSVPForm } from './components/labs/EventRSVP/EventRSVPFrom.jsx'

function App() {
  

  return (
    <>
      
    <ReusableFooter />
    <MoodBoard />
    <ColorPicker />
    <OTPGenerator />
    <EventRSVPForm />
   <CurrencyConverter />
   <TicTacToe /> 
     
    </>
  )
}

export default App
