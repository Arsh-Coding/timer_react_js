import { useState, useRef } from "react"
import Controls from "./Controls"
import TimeDisplay from "./TimeDisplay"
import { formatTime } from "../utils/formatTime"

export default function Timer() {
    const [minutes, setMinutes] = useState("")
    const [seconds, setSeconds] = useState("")
    const [timeLeft, setTimeLeft] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

    const endTimeRef = useRef(null)
    const intervalRef = useRef(null)

    const start = () => {
        if (!timeLeft) {
            const totalMs = (minutes * 60 + Number(seconds)) * 1000
            setTimeLeft(totalMs)
            endTimeRef.current = Date.now() + totalMs
        } else {
            endTimeRef.current = Date.now() + timeLeft
        }

        setIsRunning(true)

        intervalRef.current = setInterval(() => {
            const remaining = endTimeRef.current - Date.now()
            if (remaining <= 0) {
                clearInterval(intervalRef.current)
                setTimeLeft(0)
                setIsRunning(false)
                alert("Time's up!")
            } else {
                setTimeLeft(remaining)
            }
        }, 10)
    }

    const pause = () => {
        clearInterval(intervalRef.current)
        setIsRunning(false)
    }

    const reset = () => {
        clearInterval(intervalRef.current)
        setIsRunning(false)
        setTimeLeft(0)
    }

    return (
        <div className="card">
            <h2 className="title">Timer</h2>

            <div className="flex gap-2 justify-center mb-4">
                <input type="number" placeholder="Min" value={minutes} onChange={e => setMinutes(e.target.value)} className="input" />
                <input type="number" placeholder="Sec" value={seconds} onChange={e => setSeconds(e.target.value)} className="input" />
            </div>

            <TimeDisplay time={formatTime(timeLeft)} />
            <Controls isRunning={isRunning} onStart={start} onPause={pause} onReset={reset} />
        </div>
    )
}