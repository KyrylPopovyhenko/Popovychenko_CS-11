import { useState } from "react"

export default function TimerForm({ onClose, onAdd}) {
    const [title, setTitle] = useState("")
    const [duration, setDuration] = useState("")
    
    function handleAdd() {
        const newTimer = {
            title: title,
            duration: Number(duration)
        }

        onAdd(newTimer)
    }
    
    return (
        <form>
            <h2>New Timer</h2>

            <input
                placeholder="Title"
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />

            <input 
                placeholder="Duration"
                type="text" 
                value={duration}
                onChange={e => setDuration(e.target.value)}
            />

            <button type="button" onClick={onClose}>
                Cancel
            </button>
            
            <button type="button" onClick={handleAdd}>
                Add
            </button>
        </form>
    )
}