import LanguageProvider from "./components/LanguageProvider";
import LanguageBox from "./components/LanguageBox";
import LanguageText from "./components/LanguageText";
import "./App.css";

function App() {
  return (
    <LanguageProvider>
      <div className="appContainer">
        <LanguageBox />
        <LanguageText />
      </div>
    </LanguageProvider>
  );
}

export default App;
