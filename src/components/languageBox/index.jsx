import React, { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import styles from "./styles.module.css";
import uaFlag from "../../assets/ua.png";
import ruFlag from "../../assets/ru.png";
import enFlag from "../../assets/en.png";
import deFlag from "../../assets/de.png";

const LanguageBox = () => {
  const { language, toggleLanguage } = useContext(LanguageContext);
  const flags = {
    ua: uaFlag,
    ru: ruFlag,
    en: enFlag,
    de: deFlag,
  };

  return (
    <button onClick={toggleLanguage} className={styles.buttonSwitch}>
      <img src={flags[language]} alt={`${language} flag`} />
      Change Language
    </button>
  );
};

export default LanguageBox;
