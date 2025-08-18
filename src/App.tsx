import { useEffect, useState } from 'react'
import './App.css'
import { BoardComponent } from './components/BoardComponent'
import { Board } from './models/Board'

function App() {
  const [board, setBoard] = useState<Board>(new Board())

  useEffect(() => {
    restartGame()
  }, [])

  function restartGame() {
    const newBoard = new Board()
    newBoard.initCells()
    newBoard.addFigures()
    setBoard(newBoard)
  }

  return (
    <div className="app">
      <BoardComponent board={board} />
    </div>
  )
}

export default App
