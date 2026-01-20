import { useState } from "react";

const bootstrapDarkColors = [
    "light", "primary", "secondary", "success", "danger", "warning", "info", "dark"
];

function Editor({ goHome }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [bgColor, setBgColor] = useState("#ffffff");
    const [textColor, setTextColor] = useState("#000000");

    return (
        <div
            className="container py-3"
            style={{ maxWidth: "800px", margin: "0 auto" }}
        >
            {/* Top Back Button */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <button className="btn btn-outline-secondary" onClick={goHome}>
                    ← Back
                </button>

                <div className="d-flex align-items-center gap-2 flex-wrap">
                    <span className="me-2">Background:</span>
                    {bootstrapDarkColors.map(color => (
                        <button
                            key={color}
                            className={`btn btn-${color} btn-sm`}
                            style={{
                                width: "25px",
                                height: "25px",
                                padding: 0,
                                borderRadius: "50%",
                                border:
                                    bgColor ===
                                        (color === "dark"
                                            ? "#343a40"
                                            : getComputedStyle(document.body).getPropertyValue(`--bs-${color}`))
                                        ? "2px solid #000"
                                        : "none"
                            }}
                            onClick={() =>
                                setBgColor(
                                    color === "dark"
                                        ? "#343a40"
                                        : getComputedStyle(document.body).getPropertyValue(`--bs-${color}`)
                                )
                            }
                        />
                    ))}
                    <span className="ms-3 me-1">Text Color:</span>
                    <input
                        type="color"
                        value={textColor}
                        onChange={e => setTextColor(e.target.value)}
                        style={{ width: "35px", height: "25px", padding: 0 }}
                    />
                </div>
            </div>

            {/* Note Editor */}
            <div
                className="border rounded shadow-sm"
                style={{
                    background: bgColor,
                    padding: "15px",
                    minHeight: "400px"
                }}
            >
                {/* Title + Save Inline */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <input
                        className="form-control fw-bold me-3"
                        placeholder="Title"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        style={{
                            fontSize: "1.5rem",
                            fontWeight: "600",
                            border: "none",
                            outline: "none",
                            background: "transparent",
                            color: textColor,
                            boxShadow: "none" // removes focus shadow
                        }}
                    />
                    <button className="btn btn-success px-4 py-2">Save</button>
                </div>

                {/* Description / Body */}
                <textarea
                    className="form-control"
                    rows="15"
                    placeholder="Write your note here..."
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    style={{
                        fontSize: "1rem",
                        lineHeight: "1.5",
                        border: "none",
                        outline: "none",
                        background: "transparent",
                        color: textColor,
                        resize: "none"
                    }}
                />
            </div>
        </div>
    );
}

export default Editor;
