'use client'

import { useState } from 'react'

type Player = 'X' | 'O' | null

export default function TicTacToe() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X')
  const [winner, setWinner] = useState<Player>(null)
  const [gameOver, setGameOver] = useState(false)

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ]

  const checkWinner = (newBoard: Player[]) => {
    for (const combo of winningCombinations) {
      const [a, b, c] = combo
      if (newBoard[a] && newBoard[a] === newBoard[b] && newBoard[a] === newBoard[c]) {
        return newBoard[a]
      }
    }
    return null
  }

  const handleClick = (index: number) => {
    if (board[index] || winner || gameOver) return

    const newBoard = [...board]
    newBoard[index] = currentPlayer
    
    const gameWinner = checkWinner(newBoard)
    const isBoardFull = newBoard.every(cell => cell !== null)

    setBoard(newBoard)
    
    if (gameWinner) {
      setWinner(gameWinner)
      setGameOver(true)
    } else if (isBoardFull) {
      setGameOver(true)
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
    setWinner(null)
    setGameOver(false)
  }

  const getStatusMessage = () => {
    if (winner) return `Player ${winner} wins!`
    if (gameOver) return "It's a tie!"
    return `Current player: ${currentPlayer}`
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Tic Tac Toe</h1>
        
        <div className="mb-6">
          <p className="text-xl font-semibold text-gray-700">{getStatusMessage()}</p>
        </div>

        <div className="grid grid-cols-3 gap-2 w-72 h-72 mx-auto mb-8">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className="w-20 h-20 bg-white border-2 border-gray-300 rounded-lg text-4xl font-bold 
                         hover:bg-gray-50 transition-colors duration-200 
                         disabled:cursor-not-allowed flex items-center justify-center
                         shadow-md hover:shadow-lg"
              disabled={cell !== null || winner !== null || gameOver}
            >
              {cell && (
                <span className={cell === 'X' ? 'text-blue-600' : 'text-red-600'}>
                  {cell}
                </span>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={resetGame}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                     transition-colors duration-200 font-semibold shadow-md hover:shadow-lg"
        >
          Reset Game
        </button>
      </div>
    </main>
  )
}