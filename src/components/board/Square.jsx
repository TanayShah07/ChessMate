import { useGameStore } from "../../store/useGameStore"

export default function Square({ piece, row, col }) {
  const {
    selectedSquare,
    selectSquare,
    makeMove,
    getLegalMoves,
    isThinking,
    activeColor,
    playerColor
  } = useGameStore()

  const squareName = `${String.fromCharCode(97 + col)}${8 - row}`
  const isDark = (row + col) % 2 === 1

  const isSelected = selectedSquare === squareName

  const legalMoves = selectedSquare
    ? getLegalMoves(selectedSquare)
    : []

  const isLegalMove = legalMoves.some(
    (move) => move.to === squareName
  )

  const handleClick = () => {
    if (isThinking) return

    // ❗ Only allow move if it's player's turn
    if (activeColor !== playerColor) return

    // Nothing selected yet
    if (!selectedSquare) {
      if (piece && piece.color === playerColor) {
        selectSquare(squareName)
      }
      return
    }

    // Deselect same square
    if (selectedSquare === squareName) {
      selectSquare(null)
      return
    }

    // Switch selection
    if (piece && piece.color === playerColor) {
      selectSquare(squareName)
      return
    }

    // Try move
    makeMove(selectedSquare, squareName)
  }

  function getPieceSymbol(piece) {
    const symbols = {
      p: { w: "♙", b: "♟" },
      r: { w: "♖", b: "♜" },
      n: { w: "♘", b: "♞" },
      b: { w: "♗", b: "♝" },
      q: { w: "♕", b: "♛" },
      k: { w: "♔", b: "♚" }
    }

    return symbols[piece.type][piece.color]
  }

  return (
    <div
      onClick={handleClick}
      style={{
        width: 70,
        height: 70,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 42,
        backgroundColor: isSelected
          ? "#f6f669"
          : isDark
          ? "#769656"
          : "#eeeed2"
      }}
    >
      {piece && (
      <span
  style={{
    color: piece.color === "w" ? "#ffffff" : "#000000",
    textShadow:
      piece.color === "w"
        ? "0 0 4px black, 0 0 8px black"
        : "0 0 3px white",
    fontWeight: "bold"
  }}
>
  {getPieceSymbol(piece)}
</span>
      )}

      {isLegalMove && !piece && (
        <div
          style={{
            width: 14,
            height: 14,
            backgroundColor: "rgba(0,0,0,0.3)",
            borderRadius: "50%",
            position: "absolute"
          }}
        />
      )}
    </div>
  )
}