import backgroundImg from './assets/background.png'
import OptionSelect from './components/OptionSelect/OptionSelect'
import './App.css'

function App() {
  return (
    <div id="viewport">
      <img className={"background"} src={backgroundImg} alt="Background" />
      <OptionSelect prompt={"TEST"} options={["1", "2", "3", "4"]} />
    </div>
  )
}

export default App
