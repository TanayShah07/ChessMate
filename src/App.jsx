import { useGameStore } from "./store/useGameStore"

import GameSetup from "./components/ui/GameSetup"
import ChessBoard from "./components/board/ChessBoard"
import PlayerPanel from "./components/ui/PlayerPanel"
import MoveHistory from "./components/ui/MoveHistory"
import GameStatus from "./components/ui/GameStatus"
import CapturedPieces from "./components/ui/CapturedPieces"

function App() {
  const gameStarted = useGameStore((state) => state.gameStarted)

  if (!gameStarted) {
    return <GameSetup />
  }

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        backgroundColor: "#0d0d0d",
        display: "flex",
        justifyContent: "center",
        gap: 40,
        padding: 20,
        color: "white",
        position: "relative" // important for overlay
      }}
    >
      <GameStatus />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <PlayerPanel color="b" />
        <CapturedPieces />
        <ChessBoard />
        <PlayerPanel color="w" />
      </div>

      <MoveHistory />
    </div>
  )
}

export default App