import { useState } from "react"
import Header from "./components/Header/Header.jsx"
import TimerForm from "./components/TimerForm/TimerForm.jsx"

export default function App() {
    const [isFormOpen, setFormOpen] = useState(false)
    const [isRunning, setRunning] = useState(true)
    const [timers, setTimers] = useState([])

    function openForm() {
        setFormOpen(true)
    }

    function closeForm() {
        setFormOpen(false)
    }

    function runTimer() {
        setRunning(true)
    }

    function stopTimer() {
        setRunning(false)
    }

    function addTimer(newTimer) {
        setTimers(prev => [...prev, newTimer])
        closeForm()
    }

    return <>
    <Header onOpen={openForm} />
    {isFormOpen && (
        <TimerForm onClose={closeForm} onAdd={addTimer} onRun={runTimer} onStop={stopTimer} />
    )}
    </>
}