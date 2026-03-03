import { useGameStore } from "../../store/useGameStore"
import Square from "./Square"

export default function ChessBoard() {
  const board = useGameStore((state) => state.board)
  const playerColor = useGameStore((state) => state.playerColor)

  const displayBoard =
    playerColor === "w"
      ? board
      : [...board].reverse().map((row) => [...row].reverse())

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(8, 70px)",
        gridTemplateRows: "repeat(8, 70px)",
        border: "4px solid #333"
      }}
    >
      {displayBoard.map((row, rowIndex) =>
        row.map((square, colIndex) => (
          <Square
            key={`${rowIndex}-${colIndex}`}
            piece={square}
            row={
              playerColor === "w" ? rowIndex : 7 - rowIndex
            }
            col={
              playerColor === "w" ? colIndex : 7 - colIndex
            }
          />
        ))
      )}
    </div>
  )
}