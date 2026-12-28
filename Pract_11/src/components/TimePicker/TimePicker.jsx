export default function TimePicker({ label, max, value, onChange }) {
    return (
        <div>
            <label>{label}</label>

            <select
                value={value}
                onChange={e => onChange(Number(e.target.value))}
            >
                {Array.from({ length: max + 1 }, (_, i) => (
                    <option key={i} value={i}>
                        {String(i).padStart(2, "0")}
                    </option>
                ))}
            </select>
        </div>
    )
}