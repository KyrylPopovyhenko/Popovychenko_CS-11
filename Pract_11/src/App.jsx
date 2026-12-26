import { useState } from "react"
import Header from "./components/Header/Header.jsx"

export default function App() {
    const [isFormOpen, setFormOpen] = useState(false)

    function openForm() {
        setFormOpen(true)
    }

    function closeForm() {
        setFormOpen(false)
    }

    return <>
    <Header onOpen={openForm} />
    {isFormOpen && <TimerForm />}
    <TimerForm onClose={closeForm} />
    </>
}