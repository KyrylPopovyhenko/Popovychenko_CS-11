export default function TimerForm({ onClose, onAdd }) {
    return (
        <form>
            <h2>New Timer</h2>

            <input type="text" name="" id="" />

            <button type="button" onClick={onClose}>
                Cancel
            </button>
            
            <button type="button" onClick={onAdd}>
                Add
            </button>
        </form>
    )
}