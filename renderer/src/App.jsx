import { useState } from "react";
import Home from "./screens/Home";
import Editor from "./screens/Editor";

function App() {
  const [currentNote, setCurrentNote] = useState(null);

  const openEditor = (note = null) => {
    setCurrentNote(note);
  };

  const goHome = () => {
    setCurrentNote(null);
  };

  return (
    <>
      {currentNote === null ? (
        <Home openEditor={openEditor} />
      ) : (
        <Editor goHome={goHome} note={currentNote} />
      )}
    </>
  );
}

export default App;
