import { useState } from "react"
import Header from "./components/Header/Header.jsx"
import TimerForm from "./components/TimerForm/TimerForm.jsx"

export default function App() {
    const [isFormOpen, setFormOpen] = useState(false)
    const [setCreateTimer] = useState(false)

    function openForm() {
        setFormOpen(true)
    }

    function closeForm() {
        setFormOpen(false)
    }

    function createTimer() {
        setCreateTimer(true)
    }

    return <>
    <Header onOpen={openForm} />
    {isFormOpen && <TimerForm onClose={closeForm} />}
    </>
}