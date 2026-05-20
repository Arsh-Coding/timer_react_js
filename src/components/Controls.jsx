export default function Controls({ isRunning, onStart, onPause, onReset }) {
    return (
        <div className="flex gap-4 justify-center mt-6">
            {!isRunning ? (
                <button onClick={onStart} className="btn-green">Start</button>
            ) : (
                <button onClick={onPause} className="btn-yellow">Pause</button>
            )}
            <button onClick={onReset} className="btn-red">Reset</button>
        </div>
    )
}
// export default function Controls({ isRunning, onStart, onPause, onReset }) {
//     return (
//         <div className="flex gap-4 justify-center mt-6">
//             {!isRunning ? (
//                 <button onClick={onStart} className="btn-green">Start</button>
//             ) : (
//                 <button onClick={onPause} className="btn-yellow">Pause</button>
//             )}
//             <button onClick={onReset} className="btn-red">Reset</button>
//         </div>
//     )
// }