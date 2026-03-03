import { useState } from "react"
import { useGameStore } from "../../store/useGameStore"
import logo from "../../assets/logo.png"

export default function GameSetup() {
  const startGame = useGameStore((state) => state.startGame)

  const [difficulty, setDifficulty] = useState(2)
  const [time, setTime] = useState(300)
  const [increment, setIncrement] = useState(0)
  const [color, setColor] = useState("w")

  const difficulties = [
    { label: "Easy", depth: 2 },
    { label: "Medium", depth: 3 },
    { label: "Hard", depth: 4 }
  ]

  const timeControls = [
    { label: "10 min", time: 600, inc: 0 },
    { label: "5 min", time: 300, inc: 0 },
    { label: "3 min", time: 180, inc: 0 },
    { label: "2 + 1", time: 120, inc: 1 },
    { label: "3 + 2", time: 180, inc: 2 },
    { label: "10 + 15", time: 600, inc: 15 }
  ]

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        backgroundColor: "#0d0d0d",
        color: "white"
      }}
    >
      {/* LEFT */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: "8%"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logo} alt="ChessMate" style={{ width: 90 }} />
          <h1 style={{ fontSize: 60 }}>ChessMate</h1>
        </div>

        <h2 style={{ marginTop: 40 }}>Play As</h2>
        <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
          <button
            onClick={() => setColor("w")}
            style={{
              padding: "12px 30px",
              background: color === "w" ? "#4CAF50" : "#222",
              color: "white",
              border: "none",
              borderRadius: 8,
              cursor: "pointer"
            }}
          >
            White
          </button>

          <button
            onClick={() => setColor("b")}
            style={{
              padding: "12px 30px",
              background: color === "b" ? "#4CAF50" : "#222",
              color: "white",
              border: "none",
              borderRadius: 8,
              cursor: "pointer"
            }}
          >
            Black
          </button>
        </div>

        <h2 style={{ marginTop: 40 }}>Difficulty</h2>
        <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
          {difficulties.map((d, i) => (
            <button
              key={i}
              onClick={() => setDifficulty(d.depth)}
              style={{
                padding: "12px 30px",
                background:
                  difficulty === d.depth ? "#4CAF50" : "#222",
                color: "white",
                border: "none",
                borderRadius: 8,
                cursor: "pointer"
              }}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <h2>Time Control</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 160px)",
            gap: 20,
            marginTop: 30
          }}
        >
          {timeControls.map((t, i) => (
            <button
              key={i}
              onClick={() => {
                setTime(t.time)
                setIncrement(t.inc)
              }}
              style={{
                padding: "15px",
                background:
                  time === t.time && increment === t.inc
                    ? "#4CAF50"
                    : "#222",
                color: "white",
                border: "none",
                borderRadius: 8,
                cursor: "pointer"
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          onClick={() =>
            startGame(time, increment, difficulty, color)
          }
          style={{
            marginTop: 50,
            padding: "16px 70px",
            fontSize: 20,
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: 10,
            cursor: "pointer"
          }}
        >
          Start Game
        </button>
      </div>
    </div>
  )
}