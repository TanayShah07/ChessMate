import { useGameStore } from "../../store/useGameStore"

export default function PlayerPanel({ color }) {
  const {
    whiteName,
    blackName,
    whiteTime,
    blackTime,
    capturedWhite,
    capturedBlack
  } = useGameStore()

  const pieceValues = { p: 1, n: 3, b: 3, r: 5, q: 9 }

  const whiteLost = capturedWhite.reduce(
    (acc, p) => acc + (pieceValues[p] || 0),
    0
  )

  const blackLost = capturedBlack.reduce(
    (acc, p) => acc + (pieceValues[p] || 0),
    0
  )

  const materialDiff = blackLost - whiteLost

  const name = color === "w" ? whiteName : blackName
  const time = color === "w" ? whiteTime : blackTime

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 12px",
        background: "#2c2c2c",
        borderRadius: 6,
        marginBottom: 8,
        width: 640
      }}
    >
      <div>
        <strong>{name}</strong>

        {color === "w" && materialDiff > 0 && (
          <span style={{ marginLeft: 8 }}>+{materialDiff}</span>
        )}

        {color === "b" && materialDiff < 0 && (
          <span style={{ marginLeft: 8 }}>
            +{Math.abs(materialDiff)}
          </span>
        )}
      </div>

      <div
        style={{
          background: "#111",
          padding: "6px 10px",
          borderRadius: 4,
          fontWeight: "bold"
        }}
      >
        {Math.floor(time / 60)}:
        {String(time % 60).padStart(2, "0")}
      </div>
    </div>
  )
}