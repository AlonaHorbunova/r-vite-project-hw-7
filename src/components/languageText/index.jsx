import React, { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import styles from "./styles.module.css";

const TextComponent = () => {
  const { language } = useContext(LanguageContext);

  const texts = {
    ua: {
      greeting: "Привіт!",
      middleText: "Життя — це подорож, сповнена загадок і відкриттів...",
      farewell: "До побачення!",
    },
    ru: {
      greeting: "Привет!",
      middleText: "Жизнь — это путешествие, полное загадок и открытий...",
      farewell: "До свидания!",
    },
    en: {
      greeting: "Hello!",
      middleText: "Life is a journey full of mysteries and discoveries...",
      farewell: "Goodbye!",
    },
    de: {
      greeting: "Hallo !",
      middleText:
        "Das Leben ist eine Reise voller Geheimnisse und Entdeckungen...",
      farewell: "Tschüss!",
    },
  };

  return (
    <div className={styles.textContainer}>
      <p>{texts[language].greeting}</p>
      <p>{texts[language].middleText}</p>
      <p>{texts[language].farewell}</p>
    </div>
  );
};

export default TextComponent;
