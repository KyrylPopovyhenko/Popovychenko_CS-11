import { useState } from "react"
import TimePicker from "../TimePicker/TimePicker"

export default function TimerForm({ onClose, onAdd}) {
    const [title, setTitle] = useState("")
    const [duration, setDuration] = useState("")

    const minutesList = Array.from({ length: 60 }, (_, i) => i)

    const [hours, setHours] = useState(0)
    const [minutes, setMinutes] = useState(0)
    const [seconds, setSeconds] = useState(0)
    
    function handleAdd(e) {
        e.preventDefault()
        const newTimer = {
            title,
            duration: Number(duration)
        }

        onAdd(newTimer)
    }
    
    return (
        <form onSubmit={handleAdd}>
            <h2>New Timer</h2>

            <input
                placeholder="Title"
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
                maxLength={30}
            />

            <TimePicker label="Hours" max={23} value={hours} onChange={setHours} />
            <TimePicker label="Minutes" max={59} value={minutes} onChange={setMinutes} />
            <TimePicker label="Seconds" max={59} value={seconds} onChange={setSeconds} />

            <button type="button" onClick={onClose}>
                Cancel
            </button>
            
            <button type="submit">Add</button>
        </form>
    )
}