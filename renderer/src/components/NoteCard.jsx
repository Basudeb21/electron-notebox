import './styles/style.css'

function NoteCard({ note, onClick, onDelete }) {
    const truncate = (text = "", max = 50) => {
        if (text.length <= max) return text;
        return text.slice(0, max) + "...";
    };

    return (
        <div
            className="card p-3 d-flex justify-content-between position-relative"
            style={{
                background: note.bgColor,
                cursor: "pointer",
                height: 160
            }}
            onClick={onClick}
        >
            {/* Delete Icon */}
            <button
                className="btn btn-sm btn-light position-absolute"
                style={{
                    top: 8,
                    right: 8,
                    borderRadius: "50%",
                    width: 28,
                    height: 28,
                    padding: 0
                }}
                onClick={(e) => {
                    e.stopPropagation(); // prevent opening note
                    onDelete(note.id);
                }}
            >
                🗑️
            </button>

            {/* Content */}
            <div>
                <h5 className="text-white mb-1">
                    {truncate(note.title, 50)}
                </h5>
                <small className="text-white d-block">
                    {truncate(note.desc, 100)}
                </small>
            </div>

            {/* Time */}
            <div className="text-end">
                <small
                    className="text-light fw-semibold"
                    style={{ fontSize: "0.75rem" }}
                >
                    21.02.2026 · 11:19 AM
                </small>
            </div>
        </div>
    );
}

export default NoteCard;


