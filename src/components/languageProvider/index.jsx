import { useState } from "react";
import LanguageContext from "../../LanguageContext";
import styles from "./styles.module.css";

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("ua");

  const toggleLanguage = () => {
    const languages = ["ua", "ru", "en", "de"];
    setLanguage((prevLanguage) => {
      const currentIndex = languages.indexOf(prevLanguage);
      const nextIndex = (currentIndex + 1) % languages.length;
      return languages[nextIndex];
    });
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      <div className={styles.languageProvider}>{children}</div>
    </LanguageContext.Provider>
  );
}

export default LanguageProvider;
