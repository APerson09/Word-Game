import { useState,  useEffect } from 'react'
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
  const [wordGuess, setWordGuess] = useState<string>("");
  const [result, setResult] = useState<{ guess: string; match: boolean } | null>(null);

   const fetchNewWord = async () => {
    await fetch("http://127.0.0.1:8000/guess");
    setResult(null);
    setWordGuess("");
  };

   useEffect(() => {
    fetchNewWord();
  },[])

  const submit = async (e:React.FormEvent) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/guess", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ guess: wordGuess }),
    })
    const data = await response.json();
    setResult(data);
    setWordGuess("");
  }


  return (
    <>
      <section id="center">
        <h1>Word Game</h1>
        <h2>Type in a 5 letter word.</h2>

        <form onSubmit={submit}>
          <input
            placeholder="Type in word"
            className="flex justify-center border-1 rounded-lg w-1/2 h-8 text-center items-center focus:within:ring-2 focus:within:ring-blue-500"
            value={wordGuess}
            onChange={(e) => setWordGuess(e.target.value)}
          />
        </form>
        
        {result && (
          <p className="mt-4 font-bold">
            {result.match
              ? `🎉 "${result.guess}" is correct!`
              : `❌ "${result.guess}" did not match.`}
          </p>
        )}

        <div className="flex justify-center gap-2">
        {Array.from({length: 5}, (_,i) => (
          result ?.match? <GreenBox key={i}/> : <GrayBox key={i}/>
        ))}
        </div>

        <KeyBoard />
      </section>
    </>
  )
}

export default App
