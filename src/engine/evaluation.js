export function evaluateBoard(chess) {
  const board = chess.board()

  const pieceValues = {
    p: 100,
    n: 300,
    b: 300,
    r: 500,
    q: 900,
    k: 10000
  }

  let total = 0

  for (let row of board) {
    for (let square of row) {
      if (square) {
        const value = pieceValues[square.type]
        total += square.color === "w" ? value : -value
      }
    }
  }

  return total
}