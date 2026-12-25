<Header onOpen={openForm} />

export default function Header({ onOpen }) {
    return (
        <header>
            <h1>My Timers</h1>
            <button onClick={onOpen}>Add Timer</button>
        </header>
    )
}