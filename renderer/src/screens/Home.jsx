import NavBar from "../components/NavBar";
import NoteCard from "../components/NoteCard";
import "../styles/home.css";

const dummyNotes = [
    {
        id: 1,
        title: "First Note",
        date: "20 Jan 2026",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus in provident laudantium deleniti, rem rerum cumque eaque, nam velit architecto laborum dicta sint eius tenetur possimus similique fuga dolores amet!",
        bgColor: "#9560f7"
    },
    {
        id: 2,
        title: "Meeting Summary",
        date: "21 Jan 2026",
        desc: "Discussed project timeline, UI improvements, and Electron IPC flow. Action items include fixing dark mode toggle, adding file persistence, and cleaning React components for better maintainability.",
        bgColor: "#04ce9b"
    },
    {
        id: 3,
        title: "Learning Electron",
        date: "22 Jan 2026",
        desc: "Electron uses a main process to control the app lifecycle and renderer processes for UI. IPC is required to safely communicate between Node.js and the browser environment.",
        bgColor: "#ff7a18"
    },
    {
        id: 4,
        title: "Ideas for NoteBox",
        date: "23 Jan 2026",
        desc: "Add folders for notes, color customization, markdown support, autosave feature, search indexing, and keyboard shortcuts like Ctrl+N and Ctrl+S for better productivity.",
        bgColor: "#1e90ff"
    },
    {
        id: 5,
        title: "Daily Tasks",
        date: "23 Jan 2026",
        desc: "Finish navbar UI, fix spacing issues, test IPC communication, improve note cards UI, and refactor code structure for scalability.",
        bgColor: "#ff4d4f"
    },
    {
        id: 6,
        title: "Bug Notes",
        date: "24 Jan 2026",
        desc: "White screen issue was caused by incorrect IPC channel name. Fixed by matching ipcRenderer.invoke with ipcMain.handle. Lesson learned: always verify channel names.",
        bgColor: "#6a5acd"
    },
    {
        id: 7,
        title: "Design Thoughts",
        date: "24 Jan 2026",
        desc: "Desktop apps should use full-width layouts, avoid anchor tags, and rely on Electron menus or custom title bars instead of web-style navigation.",
        bgColor: "#20c997"
    },
    {
        id: 8,
        title: "React Cleanup",
        date: "25 Jan 2026",
        desc: "Removed unused CRA files like reportWebVitals and setupTests. Simplified components and moved styles into a dedicated styles folder.",
        bgColor: "#fd7e14"
    },
    {
        id: 9,
        title: "Future Features",
        date: "25 Jan 2026",
        desc: "Plan to add filesystem-based storage in D:/notebox, CRUD operations for notes, folder separation, and persistent app settings.",
        bgColor: "#198754"
    },
    {
        id: 10,
        title: "Motivation",
        date: "26 Jan 2026",
        desc: "Consistency matters more than speed. Building NoteBox step by step helps understand Electron, React, and desktop app architecture deeply.",
        bgColor: "#343a40"
    }
];


function Home({ openEditor }) {
    return (
        <div className="container-fluid p-0">
            <div className="nav-container bg-dark">
                <NavBar onClick={() => openEditor(dummyNotes[0])} />
            </div>

            <div className="main-content row gx-3 mx-3 mt-3">
                {dummyNotes.map(note => (
                    <div className="col-4 mb-3" key={note.id}>
                        <NoteCard note={note}
                            onClick={() => openEditor(note)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );

}

export default Home;

