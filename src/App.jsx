import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router';
import Home from './pages/Home/Home'
import ChessPlayers from './pages/ChessPlayers/ChessPlayers'
import NewChessPlayer from './pages/NewChessPlayer/NewChessPlayer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/jatekosok' element={<ChessPlayers />} />
        <Route path='/ujjatekos' element={<NewChessPlayer />} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
