import { useState } from 'react'
import './App.css'
import GrayBox from './grayBox'
import GreenBox from './greenBox'
import YellowBox from './yellowBox'
import Keys from './keys'
import KeyBox from './keyBox'

interface Key {
  id: string;
  name: string;
}

function KeyBoard() {
    const rows: Key[][] = [
        Keys.slice(0,10),
        Keys.slice(10,19),
        Keys.slice(19)
    ];

    return (
      <div>
          <div className="flex justify-center flex-wrap gap-2 items-center m-33">
            {rows.map((row: Key[], rowIndex: number) => (
              <div key={rowIndex} className="flex justify-center gap-2">
                {row.map((key: Key) => (
                  <KeyBox key={key.id} name={key.name} />
                ))}
              </div>
            ))}
          </div>
        </div>
    )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <h1>Word Game</h1>
        <h2>Type in a 5 letter word.</h2>

        <input
        placeholder="Type in word"
        className="flex justify-center border-1 rounded-lg w-1/2 h-8 text-center items-center focus:within:ring-2 focus:within:ring-blue-500"
        >
        </input>
        <div className="flex justify-center gap-2">
        {Array.from({length: 5}, (_,i) => (
          <GrayBox key={i}/>
        ))}
        </div>

        <KeyBoard />
        {/*<button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>*/}
      </section>
    </>
  )
}

export default App
