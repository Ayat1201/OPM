import { useState, useEffect } from "react"
import "./App.css"

function App() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [mode, setMode] = useState("encrypt") // "encrypt" or "decrypt"

  // Cipher mapping: English letter -> Cipher symbol
  const cipherMap = {
    'A': '1', 'B': '2', 'C': '3', 'D': '4', 'E': '5',
    'F': '6', 'G': '7', 'H': '8', 'I': '9',
    'J': '-', 'K': '_', 'L': '+', 'M': '=', 'N': '[',
    'O': ']', 'P': '\\', 'Q': '|', 'R': '*', 'S': '&',
    'T': '^', 'U': '%', 'V': '$', 'W': '#', 'X': '@',
    'Y': '!', 'Z': '~'
  }

  // Reverse mapping: Cipher symbol -> English letter
  const reverseCipherMap = {}
  Object.keys(cipherMap).forEach(key => {
    reverseCipherMap[cipherMap[key]] = key
  })

  const handleInputChange = (e) => {
    const value = e.target.value
    setInput(value)
    translate(value)
  }

  const translate = (text, currentMode) => {
    const modeToUse = currentMode !== undefined ? currentMode : mode
    
    if (!text.trim()) {
      setOutput("")
      return
    }

    if (modeToUse === "encrypt") {
      // Encrypt: English -> Cipher
      let result = ""
      for (let i = 0; i < text.length; i++) {
        const char = text[i].toUpperCase()
        if (char === " ") {
          result += " "
        } else if (cipherMap[char]) {
          result += cipherMap[char]
        } else {
          result += char // Keep non-alphabetic characters as-is
        }
      }
      setOutput(result)
    } else {
      // Decrypt: Cipher -> English
      let result = ""
      for (let i = 0; i < text.length; i++) {
        const char = text[i]
        if (char === " ") {
          result += " "
        } else if (reverseCipherMap[char]) {
          result += reverseCipherMap[char]
        } else {
          result += char // Keep unrecognized characters as-is
        }
      }
      setOutput(result)
    }
  }

  // Re-translate when mode changes
  useEffect(() => {
    if (input) {
      translate(input, mode)
    }
  }, [mode])

  const toggleMode = () => {
    const newMode = mode === "encrypt" ? "decrypt" : "encrypt"
    // Swap input and output when toggling
    const currentOutput = output
    setInput(currentOutput)
    setMode(newMode)
    // Translation will happen via useEffect
  }

  return (
    <div className="app">
      <div className="translator-container">
        <div className="mode-toggle">
          <button 
            className={`mode-btn ${mode === "encrypt" ? "active" : ""}`}
            onClick={toggleMode}
          >
            {mode === "encrypt" ? "Encrypt" : "Decrypt"}
          </button>
        </div>

        <div className="input-section">
          <label className="section-label">Input:</label>
          <textarea
            className="input-field"
            value={input}
            onChange={handleInputChange}
            placeholder={mode === "encrypt" 
              ? "Type English text to encrypt" 
              : "Type cipher text to decrypt"}
          />
        </div>

        <div className="output-section">
          <label className="section-label">Output:</label>
          <textarea
            className="output-field"
            value={output}
            readOnly
            placeholder="The translated message appears here"
          />
        </div>
      </div>
    </div>
  )
}

export default App
