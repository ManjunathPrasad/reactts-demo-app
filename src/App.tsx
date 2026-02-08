import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-blue-600 flex flex-col items-center justify-center text-white">
      <div className="flex gap-8 mb-8">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo hover:drop-shadow-lg transition-all" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react hover:drop-shadow-lg transition-all" alt="React logo" />
        </a>
      </div>
      
      <h1 className="text-5xl font-bold mb-8">Vite + React</h1>
      
      <div className="card bg-white/10 backdrop-blur-sm p-8 rounded-xl shadow-2xl">
        <button 
          onClick={() => setCount((count) => count + 1)}
          className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-100 transition-colors mb-4"
        >
          count is {count}
        </button>
        <p className="text-sm">
          Edit <code className="bg-black/20 px-2 py-1 rounded">src/App.tsx</code> and save to test HMR
        </p>
      </div>
      
      <p className="read-the-docs mt-8 text-white/70">
        Click on the Vite and React logos to learn more
      </p>
    </div>
  )
}

export default App