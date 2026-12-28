import { useState } from 'react'
import './App.css'
import GrayBox from './grayBox'
import GreenBox from './greenBox'
import YellowBox from './yellowBox'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <h1>Word Game</h1>
        <h2>Type in a 5 letter word.</h2>
        <div className="">
          <GrayBox />
          <GreenBox />
          <YellowBox />
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>
    </>
  )
}

export default App
