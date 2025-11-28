import Header from "./components/Header";
import ThemeProvider from "./components/ThemeProvider";
import "./theme.css";

function App() {
  return (
    <ThemeProvider>
      <div className="app-container">
        <Header />
        <main>
          <p> Contenido de mi app</p>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
