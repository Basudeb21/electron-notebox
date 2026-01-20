import { useState, useEffect } from "react";

function NavBar({ onClick }) {
    const [dark, setDark] = useState(true);

    // Apply theme to whole app
    useEffect(() => {
        document.body.classList.toggle("bg-dark", dark);
        document.body.classList.toggle("text-white", dark);
    }, [dark]);

    return (
        <nav className={`navbar ${dark ? "navbar-dark bg-dark" : "bg-body-tertiary"} p-2`}>
            <div className="container-fluid px-3 d-flex justify-content-between">

                {/* Left */}
                <div className="d-flex align-items-center gap-2">
                    <img src="/logo.png" alt="Logo" width="50" height="50" />
                    <h4 className="mb-0">NoteBox</h4>
                </div>

                {/* Right */}
                <div className="d-flex align-items-center gap-3">

                    <input
                        type="search"
                        className="form-control"
                        placeholder="Search notes..."
                        style={{ width: "220px" }}
                    />

                    <button className="btn btn-primary" onClick={onClick}>
                        + Add Note
                    </button>

                    <div className="form-check form-switch m-0">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            role="switch"
                            id="themeSwitch"
                            checked={dark}
                            onChange={() => setDark(!dark)}
                        />
                        <label className="form-check-label" htmlFor="themeSwitch">
                            {dark ? "🌙" : "☀️"}
                        </label>
                    </div>

                </div>

            </div>
        </nav>
    );
}

export default NavBar;
