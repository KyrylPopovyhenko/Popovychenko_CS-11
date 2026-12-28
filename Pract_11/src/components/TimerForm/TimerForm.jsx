import { useState } from "react"

export default function TimerForm({ onClose, onAdd}) {
    const [title, setTitle] = useState("")
    const [duration, setDuration] = useState("")
    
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
            />

            <input
                type="number"
                placeholder="Duration"
                min={1}
                max={3600}
                step={1}
                required
                value={duration}
                onChange={e => setDuration(e.target.value)}
            />

            <button type="button" onClick={onClose}>
                Cancel
            </button>
            
            <button type="submit">Add</button>
        </form>
    )
}