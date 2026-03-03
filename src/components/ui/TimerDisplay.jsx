import { useEffect } from "react"
import { useGameStore } from "../../store/useGameStore"

export default function TimerDisplay() {
  const { whiteTime, blackTime, chess } = useGameStore()

  useEffect(() => {
    const interval = setInterval(() => {
      const turn = chess.turn()
      useGameStore.setState((state) => ({
        whiteTime: turn === "w" ? state.whiteTime - 1 : state.whiteTime,
        blackTime: turn === "b" ? state.blackTime - 1 : state.blackTime
      }))
    }, 1000)

    return () => clearInterval(interval)
  }, [chess])

  return (
    <div>
      <div>White: {whiteTime}s</div>
      <div>Black: {blackTime}s</div>
    </div>
  )
}