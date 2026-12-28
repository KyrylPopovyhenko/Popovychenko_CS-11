import { useState } from "react"

export default function TimerForm({ onClose, onAdd, onRun, onStop }) {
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

            <input type="text" name="" id="" />

            <button type="button" onClick={onClose}>
                Cancel
            </button>
            
            <button type="button" onClick={handleAdd}>
                Add
            </button>
        </form>
    )
}