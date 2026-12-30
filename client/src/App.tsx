import './App.css'
import { Excalidraw } from "@excalidraw/excalidraw";

function App() {

  let lastSignal = "";

  return (
    <>
    <h1 style={{textAlign: "center"}}>Example</h1>
    <div style={{height: "500px"}}>
      <Excalidraw
        onChange={(elements, appState) => 
        {
          const signal = JSON.stringify({
            newElement: appState.newElement !== null,
            dragging: appState.selectedElementsAreBeingDragged,
            resizing: appState.isResizing,
            rotating: appState.isRotating,
            editingText: appState.editingTextElement,
            multi: appState.multiElement !== null,
            cursorButton: appState.cursorButton,
          });

          if (signal != lastSignal) {
            lastSignal = signal;
            console.log(signal)
          }
        }
        }
      />
    </div>
    </>
  )
}

export default App
