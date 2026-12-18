import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal as TerminalIcon, X, CornerDownLeft, RefreshCw } from 'lucide-react'
import { profileData } from '../data/profileData'

// Snake Game Constants
const GRID_SIZE = 15
const INITIAL_SNAKE = [[5, 5], [5, 4], [5, 3]]
const INITIAL_DIRECTION = [0, 1] // Right

export const TerminalModal = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    { type: 'output', text: 'Figure0ut CLI Terminal v2.0.0 (Pablo Bernal)' },
    { type: 'output', text: 'Type "help" to see available commands.' },
  ])
  const [inSnakeMode, setInSnakeMode] = useState(false)
  const [snake, setSnake] = useState(INITIAL_SNAKE)
  const [direction, setDirection] = useState(INITIAL_DIRECTION)
  const [food, setFood] = useState([8, 8])
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  const inputRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history, snake])

  // Snake Game Loop
  useEffect(() => {
    if (!inSnakeMode || gameOver) return

    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const head = [prevSnake[0][0] + direction[0], prevSnake[0][1] + direction[1]]

        // Collision with walls
        if (
          head[0] < 0 ||
          head[0] >= GRID_SIZE ||
          head[1] < 0 ||
          head[1] >= GRID_SIZE ||
          prevSnake.some((segment) => segment[0] === head[0] && segment[1] === head[1])
        ) {
          setGameOver(true)
          return prevSnake
        }

        const newSnake = [head, ...prevSnake]

        // Collision with food
        if (head[0] === food[0] && head[1] === food[1]) {
          setScore((s) => s + 10)
          setFood([
            Math.floor(Math.random() * GRID_SIZE),
            Math.floor(Math.random() * GRID_SIZE),
          ])
        } else {
          newSnake.pop()
        }

        return newSnake
      })
    }, 150)

    return () => clearInterval(interval)
  }, [inSnakeMode, direction, food, gameOver])

  // Keyboard controls for Snake game & Terminal
  useEffect(() => {
    if (!inSnakeMode) return

    const handleSnakeKeys = (e) => {
      if (['ArrowUp', 'w', 'W'].includes(e.key) && direction[0] !== 1) setDirection([-1, 0])
      if (['ArrowDown', 's', 'S'].includes(e.key) && direction[0] !== -1) setDirection([1, 0])
      if (['ArrowLeft', 'a', 'A'].includes(e.key) && direction[1] !== 1) setDirection([0, -1])
      if (['ArrowRight', 'd', 'D'].includes(e.key) && direction[1] !== -1) setDirection([0, 1])
      if (['q', 'Q', 'Escape'].includes(e.key)) {
        setInSnakeMode(false)
        setHistory((prev) => [...prev, { type: 'output', text: `Snake Game Exited. Final Score: ${score}` }])
      }
    }

    window.addEventListener('keydown', handleSnakeKeys)
    return () => window.removeEventListener('keydown', handleSnakeKeys)
  }, [inSnakeMode, direction, score])

  const restartSnake = () => {
    setSnake(INITIAL_SNAKE)
    setDirection(INITIAL_DIRECTION)
    setFood([8, 8])
    setScore(0)
    setGameOver(false)
  }

  const handleCommand = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      const cmd = input.trim().toLowerCase()
      const newHistory = [...history, { type: 'input', text: input }]

      switch (cmd) {
        case 'help':
          newHistory.push({
            type: 'output',
            text: `Available commands:
  - help      : Display available CLI commands
  - about     : Learn about Pablo Bernal (Figure0ut)
  - projects  : List production case studies & live demos
  - skills    : Detailed tech stack proficiency
  - contact   : Direct email, LinkedIn, and GitHub links
  - snake     : Launch retro Snake Game inside terminal
  - resume    : View/Download official CV
  - clear     : Clear terminal screen
  - exit      : Close interactive terminal modal`,
          })
          break
        case 'about':
          newHistory.push({
            type: 'output',
            text: `${profileData.personal.name} (${profileData.personal.brandName}) — ${profileData.personal.title}\n${profileData.summary.en}`,
          })
          break
        case 'projects':
          newHistory.push({
            type: 'output',
            text: `Featured Case Studies:
  1. StockAI      - Centralized Inventory & Predictive Analytics (React, FastAPI, Gemini AI, SQLite) -> ${profileData.projects[0].liveDemo}
  2. Zénika Club  - Enterprise Platform Migration & Custom Management (React, Java, Spring, Postgres)
  3. POS System   - Point of Sale & Loss Margin Optimization (Python, Django REST Framework, Postgres)`,
          })
          break
        case 'skills':
          newHistory.push({
            type: 'output',
            text: 'Languages: Python, Java, JavaScript/TypeScript, SQL\nFrameworks: React 19, Spring Boot, FastAPI, Django REST Framework, Tailwind CSS v4\nInfrastructure & AI: Docker, PostgreSQL, Gemini AI, Git, Linux',
          })
          break
        case 'contact':
          newHistory.push({
            type: 'output',
            text: `Email: ${profileData.personal.email}\nLinkedIn: ${profileData.personal.linkedin}\nGitHub: ${profileData.personal.github}`,
          })
          break
        case 'snake':
          setInSnakeMode(true)
          restartSnake()
          newHistory.push({
            type: 'output',
            text: 'Snake Game Started! Use Arrow Keys or WASD to control. Press Q to exit.',
          })
          break
        case 'resume':
        case 'cv':
          newHistory.push({
            type: 'output',
            text: 'Official CV PDF available. Opening LinkedIn / GitHub profile resources...',
          })
          window.open(profileData.personal.linkedin, '_blank')
          break
        case 'clear':
          setHistory([])
          setInput('')
          return
        case 'exit':
          onClose()
          setInput('')
          return
        default:
          newHistory.push({
            type: 'output',
            text: `Command not found: "${cmd}". Type "help" for a list of available commands.`,
          })
      }

      setHistory(newHistory)
      setInput('')
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl shadow-cyan-950/50 overflow-hidden font-mono text-xs sm:text-sm"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-950/90 border-b border-slate-800 select-none">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer" onClick={onClose} />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-slate-400 text-xs ml-2 flex items-center gap-1.5">
                <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
                figure0ut@portfolio: ~ {inSnakeMode ? '(Snake Mode)' : ''}
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-200 transition-colors p-1 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Terminal Body */}
          <div className="p-4 h-96 overflow-y-auto space-y-2 text-slate-300">
            {inSnakeMode ? (
              /* Playable Retro Snake Game Screen */
              <div className="flex flex-col items-center justify-center h-full gap-3">
                <div className="flex items-center justify-between w-full max-w-[260px] text-xs font-mono">
                  <span className="text-cyan-400 font-bold">SCORE: {score}</span>
                  <span className="text-slate-500">PRESS Q TO EXIT</span>
                </div>

                {/* Snake Grid Board */}
                <div
                  className="grid bg-slate-950 border border-slate-800 rounded-xl p-1 gap-[1px]"
                  style={{
                    gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
                    width: '260px',
                    height: '260px',
                  }}
                >
                  {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
                    const row = Math.floor(index / GRID_SIZE)
                    const col = index % GRID_SIZE
                    const isSnake = snake.some((segment) => segment[0] === row && segment[1] === col)
                    const isHead = snake[0][0] === row && snake[0][1] === col
                    const isFood = food[0] === row && food[1] === col

                    return (
                      <div
                        key={index}
                        className={`rounded-[2px] transition-colors ${
                          isHead
                            ? 'bg-cyan-400 shadow-sm shadow-cyan-400'
                            : isSnake
                            ? 'bg-cyan-600/80'
                            : isFood
                            ? 'bg-emerald-400 animate-ping'
                            : 'bg-slate-900/40'
                        }`}
                      />
                    )
                  })}
                </div>

                {gameOver ? (
                  <div className="flex items-center gap-3">
                    <span className="text-red-400 font-bold">GAME OVER!</span>
                    <button
                      onClick={restartSnake}
                      className="flex items-center gap-1 px-3 py-1 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs"
                    >
                      <RefreshCw className="w-3 h-3" /> Retry
                    </button>
                  </div>
                ) : (
                  <span className="text-[10px] text-slate-500 font-mono">
                    Use Arrow Keys or WASD to navigate
                  </span>
                )}
              </div>
            ) : (
              /* Normal Terminal History & Prompt */
              <>
                {history.map((item, index) => (
                  <div key={index} className="leading-relaxed">
                    {item.type === 'input' ? (
                      <div className="flex items-center gap-2 text-cyan-400">
                        <span className="text-emerald-400">figure0ut@dev:~$</span>
                        <span>{item.text}</span>
                      </div>
                    ) : (
                      <pre className="whitespace-pre-wrap text-slate-300 font-mono text-xs">{item.text}</pre>
                    )}
                  </div>
                ))}

                <div className="flex items-center gap-2 pt-1 text-cyan-400">
                  <span className="text-emerald-400">figure0ut@dev:~$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleCommand}
                    className="flex-1 bg-transparent border-none outline-none text-slate-100 font-mono focus:ring-0"
                    placeholder="type 'help' or 'snake'..."
                    autoFocus
                  />
                  <CornerDownLeft className="w-3.5 h-3.5 text-slate-600 animate-pulse" />
                </div>
                <div ref={bottomRef} />
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
