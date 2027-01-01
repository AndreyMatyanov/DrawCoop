import './App.css'
import { Excalidraw } from "@excalidraw/excalidraw";
import '@excalidraw/excalidraw/index.css'

function App() {
  return (
    <>
    <h1 style={{textAlign: "center"}}>Example</h1>
    <div style={{height: "500px"}}>
      <Excalidraw/>
    </div>
    </>
  )
}

export default App
