import "./App.css";
import useCopyToClipboard from "./hooks/useCopyToClipboard.js";
function App() {
  const [copied, copy] = useCopyToClipboard("GoodBye World!");
  return (
    <div style={{ margin: "20px" }}>
      {copied && "Copied!"}
      <br />
      <button onClick={copy}>Copy</button>
      <br />
      <input type="text" placeholder="paste" />
    </div>
  );
}

export default App;
