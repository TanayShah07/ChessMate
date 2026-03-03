import { useGameStore } from "../../store/useGameStore"

export default function MoveHistory() {
  const history = useGameStore((state) => state.moveHistory)

  const groupedMoves = []

  for (let i = 0; i < history.length; i += 2) {
    groupedMoves.push({
      moveNumber: i / 2 + 1,
      white: history[i],
      black: history[i + 1]
    })
  }

  return (
    <div
      style={{
        width: 220,
        background: "#2c2c2c",
        padding: 10,
        borderRadius: 6,
        maxHeight: 600,
        overflowY: "auto"
      }}
    >
      <h3>Moves</h3>

      {groupedMoves.map((move, index) => (
        <div key={index} style={{ display: "flex", gap: 10 }}>
          <span>{move.moveNumber}.</span>
          <span>{move.white}</span>
          <span>{move.black}</span>
        </div>
      ))}
    </div>
  )
}