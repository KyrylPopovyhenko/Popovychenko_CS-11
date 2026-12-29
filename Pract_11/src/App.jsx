import { useState, useEffect } from "react"
import Header from "./components/Header/Header.jsx"
import TimerForm from "./components/TimerForm/TimerForm.jsx"

export default function App() {
    const [isFormOpen, setFormOpen] = useState(false)
    const [timers, setTimers] = useState([])

    const sortedTimers = timers.toSorted((a, b) => a.remaining - b.remaining)

    function openForm() {
        setFormOpen(true)
    }

    function closeForm() {
        setFormOpen(false)
    }

    function addTimer(newTimer) {
        setTimers(prev => [...prev, newTimer])
        closeForm()
    }

    function tick(timer) {
        if (!timer.isRunning) return timer

        const time = Math.max(0, timer.remaining - 1)
        
        return {
            ...timer,
            remaining: time,
            isRunning: time > 0
        }
    }

    function formatTime(totalSeconds) {
        const m = Math.floor(totalSeconds / 60) % 60
        const s = totalSeconds % 60
        const h = Math.floor(totalSeconds / 3600)

        return [h, m, s]
        .map(n => String(n).padStart(2, "0"))
        .join(":")
    }

    function toggleTimer(id) {
        setTimers(prev => prev.map(timer => {
            if (timer.id !== id || timer.remaining === 0) return timer

            return {
                ...timer,
                isRunning: !timer.isRunning
            }
        }))
    }

    function deleteTimer(id) {
        setTimers(prev => prev.filter(timer => timer.id !== id))
    }

    useEffect(() => {

        const update = setInterval(() => {
            setTimers(prev => prev.map(tick))
        }, 1000)

        return () => clearInterval(update)

    }, [])
    
    return <>
    <Header onOpen={openForm} />
    {isFormOpen && (
        <TimerForm onClose={closeForm} onAdd={addTimer} />
    )}
    <main>
        {sortedTimers.map(timer => (
            <article key={timer.id}>
                <h2>{timer.title}</h2>
                <p>{formatTime(timer.remaining)}</p>
                <button type="button" disabled={timer.remaining === 0} onClick={() => toggleTimer(timer.id)}>{timer.isRunning ? "Pause" : "Resume"}</button>
                <button type="button" onClick={() => deleteTimer(timer.id)}>Delete</button>
                <progress value={timer.duration - timer.remaining} max={timer.duration}></progress>
            </article>
        ))}
    </main>
    </>
}