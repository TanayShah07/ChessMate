import { useGameStore } from "../../store/useGameStore"

export default function CapturedPieces() {
  const { capturedWhite, capturedBlack } = useGameStore()

  // Standard chess values
  const pieceValues = {
    p: 1,
    n: 3,
    b: 3,
    r: 5,
    q: 9
  }

  // White captured black pieces
  const whiteCapturedPoints = capturedBlack.reduce(
    (acc, p) => acc + (pieceValues[p] || 0),
    0
  )

  // Black captured white pieces
  const blackCapturedPoints = capturedWhite.reduce(
    (acc, p) => acc + (pieceValues[p] || 0),
    0
  )

  const materialDiff = whiteCapturedPoints - blackCapturedPoints

  const pieceSymbols = {
    p: { w: "♙", b: "♟" },
    r: { w: "♖", b: "♜" },
    n: { w: "♘", b: "♞" },
    b: { w: "♗", b: "♝" },
    q: { w: "♕", b: "♛" }
  }

  return (
    <div
      style={{
        marginBottom: 10,
        padding: 10,
        background: "#2c2c2c",
        borderRadius: 6,
        width: 640
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* Black captured (white pieces) */}
        <div>
          <strong>Black Captured:</strong>
          <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
            {capturedWhite.map((piece, i) => (
              <span key={i} style={{ fontSize: 24 }}>
                {pieceSymbols[piece].w}
              </span>
            ))}
          </div>
        </div>

        {/* White captured (black pieces) */}
        <div>
          <strong>White Captured:</strong>
          <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
            {capturedBlack.map((piece, i) => (
              <span key={i} style={{ fontSize: 24 }}>
                {pieceSymbols[piece].b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Material Advantage */}
      {materialDiff !== 0 && (
        <div style={{ textAlign: "center", marginTop: 8, fontWeight: "bold" }}>
          {materialDiff > 0
            ? `White +${materialDiff}`
            : `Black +${Math.abs(materialDiff)}`}
        </div>
      )}
    </div>
  )
}