import "./App.css";
import ThemeProvider from "./context/ThemeProvider";
import { useTheme } from "./context/useTheme";
import ReduxThemeDemo from "./redux/ReduxThemeDemo";

function App() {
  return (
    <div style={{ display: "flex", gap: 40 }}>
      <section>
        <h2>Context</h2>
        <ThemeProvider>
          <Layout />
        </ThemeProvider>
      </section>

      <section>
        <h2>Redux Toolkit</h2>
        <ReduxThemeDemo />
      </section>
    </div>
  );
}
function Layout() {
  return (
    <div>
      <Header />
      <Content />
    </div>
  );
}
function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button onClick={toggleTheme}>
      {theme === "light" ? "🌙 Koyu moda geç" : "☀️ Açık moda geç"}
    </button>
  );
}
function Content() {
  const { theme } = useTheme();
  const style = {
    background: theme === "light" ? "#fff" : "#222",
    color: theme === "light" ? "#222" : "#fff",
    padding: 20,
    marginTop: 10,
  };
  return <p style={style}>Şu anki tema: {theme}</p>;
}
export default App;
