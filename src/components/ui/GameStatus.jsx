import { useGameStore } from "../../store/useGameStore"

export default function GameStatus() {
  const status = useGameStore((state) => state.gameStatus)

  if (
    status !== "check" &&
    status !== "checkmate" &&
    status !== "timeout-white-wins" &&
    status !== "timeout-black-wins"
  ) {
    return null
  }

  let message = ""
  let color = "orange"

  if (status === "check") {
    message = "CHECK"
    color = "orange"
  }

  if (status === "checkmate") {
    message = "CHECKMATE"
    color = "red"
  }

  if (status === "timeout-white-wins") {
    message = "White Wins on Time"
    color = "red"
  }

  if (status === "timeout-black-wins") {
    message = "Black Wins on Time"
    color = "red"
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        left: "50%",
        transform: "translateX(-50%)",
        padding: "10px 30px",
        backgroundColor: "#000",
        borderRadius: 8,
        color: color,
        fontWeight: "bold",
        fontSize: 22,
        letterSpacing: 1,
        zIndex: 10,
        boxShadow: "0 5px 20px rgba(0,0,0,0.6)"
      }}
    >
      {message}
    </div>
  )
}