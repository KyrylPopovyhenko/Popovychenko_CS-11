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
                <p>{timer.remaining} сек.</p>
            </article>
        ))}
    </main>
    </>
}