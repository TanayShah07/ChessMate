import { evaluateBoard } from "./evaluation"

/*
  Minimax Algorithm
  White = Maximizing player
  Black = Minimizing player
*/

function minimax(chess, depth, isMaximizing) {
  // Base case
  if (depth === 0 || chess.isGameOver()) {
    return evaluateBoard(chess)
  }

  const moves = chess.moves()

  if (isMaximizing) {
    let maxEval = -Infinity

    for (let move of moves) {
      // Clone game state safely using FEN
      const newGame = new chess.constructor(chess.fen())
      newGame.move(move)

      const evaluation = minimax(newGame, depth - 1, false)
      maxEval = Math.max(maxEval, evaluation)
    }

    return maxEval
  } else {
    let minEval = Infinity

    for (let move of moves) {
      // Clone game state safely using FEN
      const newGame = new chess.constructor(chess.fen())
      newGame.move(move)

      const evaluation = minimax(newGame, depth - 1, true)
      minEval = Math.min(minEval, evaluation)
    }

    return minEval
  }
}

/*
  Get Best Move for AI (Black)
  AI = minimizing player
  If multiple equally good moves exist,
  randomly choose one to avoid predictability.
*/

export function getBestMove(chess, depth) {
  let bestMoves = []
  let bestValue = Infinity

  const moves = chess.moves()

  for (let move of moves) {
    const newGame = new chess.constructor(chess.fen())
    newGame.move(move)

    const boardValue = minimax(newGame, depth - 1, true)

    if (boardValue < bestValue) {
      bestValue = boardValue
      bestMoves = [move]
    } 
    else if (boardValue === bestValue) {
      bestMoves.push(move)
    }
  }

  if (bestMoves.length === 0) return null

  // Randomly select among equally best moves
  const randomIndex = Math.floor(Math.random() * bestMoves.length)
  return bestMoves[randomIndex]
}