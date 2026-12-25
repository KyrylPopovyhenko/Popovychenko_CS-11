import { useState } from "react"

export default function App() {
    const [isFormOpen, setFormOpen] = useState(false)

    function openForm() {
        setFormOpen(true)
    }

    return <>
    {isFormOpen && <TimerForm />}
    </>
}