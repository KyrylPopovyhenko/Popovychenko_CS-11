import "./Timer.css";

export default function Timer({ onToggle, onDelete, timer }) {

    function formatTime(totalSeconds) {
        const m = Math.floor(totalSeconds / 60) % 60
        const s = totalSeconds % 60
        const h = Math.floor(totalSeconds / 3600)

        return [h, m, s]
        .map(n => String(n).padStart(2, "0"))
        .join(":")
    }

    return (
        <article>
            <h2>{timer.title}</h2>
            <p>{formatTime(timer.remaining)}</p>
            <button type="button" disabled={timer.remaining === 0} onClick={() => onToggle(timer.id)}>{timer.isRunning ? "Pause" : "Resume"}</button>
            <button type="button" onClick={() => onDelete(timer.id)}>Delete</button>
            <progress value={timer.duration - timer.remaining} max={timer.duration}></progress>
        </article>
    )
}