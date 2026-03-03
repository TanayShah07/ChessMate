import { create } from "zustand"
import { Chess } from "chess.js"
import { getBestMove } from "../engine/minimax"

const chess = new Chess()
let timerInterval = null

export const useGameStore = create((set, get) => ({
  chess,
  board: chess.board(),

  // Setup
  difficulty: 2,
  initialTime: 300,
  increment: 0,
  gameStarted: false,
  playerColor: "w",

  // Timer
  whiteTime: 300,
  blackTime: 300,
  activeColor: "w",

  // Game State
  selectedSquare: null,
  isThinking: false,
  moveHistory: [],
  capturedWhite: [],   // white pieces that got captured
  capturedBlack: [],   // black pieces that got captured
  gameStatus: "idle",

  /* ================= START GAME ================= */
  startGame: (time, increment, difficulty, playerColor) => {
    chess.reset()

    if (timerInterval) clearInterval(timerInterval)

    set({
      board: chess.board(),
      difficulty,
      increment,
      initialTime: time,
      whiteTime: time,
      blackTime: time,
      activeColor: "w",
      selectedSquare: null,
      moveHistory: [],
      capturedWhite: [],
      capturedBlack: [],
      gameStatus: "playing",
      gameStarted: true,
      playerColor
    })

    get().startTimer()

    // If user chose black → AI (white) moves first
    if (playerColor === "b") {
      setTimeout(() => {
        get().triggerAiMove()
      }, 500)
    }
  },

  /* ================= TIMER ================= */
  startTimer: () => {
    if (timerInterval) clearInterval(timerInterval)

    timerInterval = setInterval(() => {
      const { activeColor, whiteTime, blackTime, gameStatus } = get()

      if (gameStatus !== "playing" && gameStatus !== "check") {
        clearInterval(timerInterval)
        return
      }

      if (activeColor === "w") {
        if (whiteTime <= 1) {
          clearInterval(timerInterval)
          set({ whiteTime: 0, gameStatus: "timeout-black-wins" })
        } else {
          set({ whiteTime: whiteTime - 1 })
        }
      } else {
        if (blackTime <= 1) {
          clearInterval(timerInterval)
          set({ blackTime: 0, gameStatus: "timeout-white-wins" })
        } else {
          set({ blackTime: blackTime - 1 })
        }
      }
    }, 1000)
  },

  switchTurn: () => {
    const { activeColor, increment } = get()

    // Add increment to player who just moved
    if (activeColor === "w") {
      set((state) => ({
        whiteTime: state.whiteTime + increment
      }))
    } else {
      set((state) => ({
        blackTime: state.blackTime + increment
      }))
    }

    set({
      activeColor: activeColor === "w" ? "b" : "w"
    })
  },

  /* ================= PLAYER MOVE ================= */
  selectSquare: (square) => set({ selectedSquare: square }),

  makeMove: (from, to) => {
    if (get().isThinking) return

    const move = chess.move({ from, to })
    if (!move) return

    const updatedHistory = [...get().moveHistory, move.san]

    const capturedWhite = [...get().capturedWhite]
    const capturedBlack = [...get().capturedBlack]

    // 🔥 FIXED CAPTURE LOGIC
    if (move.captured) {
      if (move.color === "w") {
        // white captured black piece
        capturedBlack.push(move.captured)
      } else {
        // black captured white piece
        capturedWhite.push(move.captured)
      }
    }

    let status = "playing"
    if (chess.isCheckmate()) status = "checkmate"
    else if (chess.isCheck()) status = "check"

    set({
      board: chess.board(),
      selectedSquare: null,
      moveHistory: updatedHistory,
      capturedWhite,
      capturedBlack,
      gameStatus: status
    })

    get().switchTurn()

    // AI only plays if it's AI's turn
    if (!chess.isGameOver()) {
      if (get().activeColor !== get().playerColor) {
        get().triggerAiMove()
      }
    }
  },

  /* ================= AI MOVE ================= */
  triggerAiMove: () => {
    set({ isThinking: true })

    setTimeout(() => {
      const depth = get().difficulty
      const bestMove = getBestMove(chess, depth)

      if (bestMove) {
        const move = chess.move(bestMove)

        const updatedHistory = [...get().moveHistory, move.san]

        const capturedWhite = [...get().capturedWhite]
        const capturedBlack = [...get().capturedBlack]

        // 🔥 SAME FIX HERE
        if (move.captured) {
          if (move.color === "w") {
            capturedBlack.push(move.captured)
          } else {
            capturedWhite.push(move.captured)
          }
        }

        let status = "playing"
        if (chess.isCheckmate()) status = "checkmate"
        else if (chess.isCheck()) status = "check"

        set({
          board: chess.board(),
          moveHistory: updatedHistory,
          capturedWhite,
          capturedBlack,
          gameStatus: status
        })

        get().switchTurn()
      }

      set({ isThinking: false })
    }, 600)
  },

  getLegalMoves: (square) =>
    chess.moves({ square, verbose: true })
}))