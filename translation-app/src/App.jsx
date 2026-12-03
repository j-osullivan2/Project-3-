import { useState } from 'react'
import { translateText } from './translate'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [output, setOutput] = useState('')

  async function handleTranslate() {
    const result = await translate(text, 'es') // 'es' = Spanish
    setOutput(result)
  }

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
      />

      <button onClick={handleTranslate}>Translate</button>

      <p>{output}</p>
    </div>
  )
}

export default App
