import { useState } from "react"
import Stopwatch from "./components/Stopwatch"
import Timer from "./components/Timer"

export default function App() {
  const [mode, setMode] = useState("stopwatch")

  return (
    <div className="min-h-screen flex flex-col items-center">
      <div className="flex gap-4 mt-10">
        <button onClick={() => setMode("stopwatch")} className="btn-green">Stopwatch</button>
        <button onClick={() => setMode("timer")} className="btn-yellow">Timer</button>
      </div>

      {mode === "stopwatch" ? <Stopwatch /> : <Timer />}
    </div>
  )
}