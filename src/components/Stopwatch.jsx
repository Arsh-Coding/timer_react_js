import { useState, useRef } from "react"
import Controls from "./Controls.jsx"
import TimeDisplay from "./TimeDisplay"
import { formatTime } from "../utils/formatTime"

export default function Stopwatch() {
    const [time, setTime] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

    const startTimeRef = useRef(null)
    const intervalRef = useRef(null)

    const start = () => {
        setIsRunning(true)
        startTimeRef.current = Date.now() - time

        intervalRef.current = setInterval(() => {
            setTime(Date.now() - startTimeRef.current)
        }, 10)
    }

    const pause = () => {
        clearInterval(intervalRef.current)
        setIsRunning(false)
    }

    const reset = () => {
        clearInterval(intervalRef.current)
        setIsRunning(false)
        setTime(0)
    }

    return (
        <div className="card" >
            <h2 className="title" > Stopwatch </h2>
            < TimeDisplay time={formatTime(time)} />
            <Controls isRunning={isRunning} onStart={start} onPause={pause} onReset={reset} />
        </div>
    )
}