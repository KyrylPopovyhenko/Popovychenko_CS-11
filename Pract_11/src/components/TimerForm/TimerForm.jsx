export default function TimerForm({ onClose }) {
    return (
        <form>
            <h2>New Timer</h2>

            <input type="text" name="" id="" />

            <button type="button" onClick={onClose}>
                Cancel
            </button>

            <button type="button" onClick={``}>
                Add
            </button>
        </form>
    )
}