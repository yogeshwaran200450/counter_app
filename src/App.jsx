import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  
  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)
  const incrementByTen = () => setCount(count + 10)
  const decrementByTen = () => setCount(count - 10)

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="logo">
            <div className="react-logo">
              <div className="nucleus"></div>
              <div className="orbit"></div>
              <div className="orbit second"></div>
              <div className="orbit third"></div>
            </div>
            <h1>React Counter</h1>
          </div>
          <p>A beautifully centered counter built with React + Vite</p>
        </header>

        <main className="main">
          <div className="counter-card">
            <div className="counter-display">
              <span className="count">{count}</span>
            </div>
            
            <div className="controls">
              <div className="main-controls">
                <button className="btn btn-decrement" onClick={decrement}>
                  <i className="icon">−</i>
                </button>
                <button className="btn btn-reset" onClick={reset}>
                  <i className="icon">↺</i>
                </button>
                <button className="btn btn-increment" onClick={increment}>
                  <i className="icon">+</i>
                </button>
              </div>
              
              <div className="secondary-controls">
                <button className="btn btn-secondary" onClick={decrementByTen}>
                  -10
                </button>
                <button className="btn btn-secondary" onClick={incrementByTen}>
                  +10
                </button>
              </div>
            </div>
          </div>
          
          <div className="stats">
            <div className="stat">
              <span className="stat-label">Parity</span>
              <span className="stat-value">{count % 2 === 0 ? "Even" : "Odd"}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Sign</span>
              <span className="stat-value">
                {count > 0 ? "Positive" : count < 0 ? "Negative" : "Zero"}
              </span>
            </div>
            <div className="stat">
              <span className="stat-label">Digits</span>
              <span className="stat-value">{Math.abs(count).toString().length}</span>
            </div>
          </div>
        </main>
        
        <footer className="footer">
          <p>Made with React and Vite</p>
        </footer>
      </div>
    </div>
  )
}

export default App