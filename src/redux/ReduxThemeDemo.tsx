// 4 KULLANIM: App.tsx'teki Context örneğinin birebir aynısı, sadece Redux ile
import { useAppDispatch, useAppSelector } from "./hooks";
import { toggleTheme } from "./themeSlice";

function ReduxThemeDemo() {
  return <ReduxLayout />;
}

// Context örneğinde olduğu gibi: hiç prop almıyor
function ReduxLayout() {
  return (
    <div>
      <ReduxHeader />
      <ReduxContent />
    </div>
  );
}

function ReduxHeader() {
  const theme = useAppSelector((state) => state.theme.theme); // OKU
  const dispatch = useAppDispatch(); // DEĞİŞTİRME aracı

  return (
    <button onClick={() => dispatch(toggleTheme())}>
      {theme === "light" ? "🌙 Koyu moda geç" : "☀️ Açık moda geç"}
    </button>
  );
}

function ReduxContent() {
  const theme = useAppSelector((state) => state.theme.theme);
  const style = {
    background: theme === "light" ? "#fff" : "#222",
    color: theme === "light" ? "#222" : "#fff",
    padding: 20,
    marginTop: 10,
  };
  return <p style={style}>Şu anki tema (Redux): {theme}</p>;
}

export default ReduxThemeDemo;
