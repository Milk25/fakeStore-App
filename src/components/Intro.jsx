// Intro.jsx
import React from "react";
import styles from "./Intro.module.css"; // ✅ Import CSS Module
// import Intro from "./components/Intro";

function Intro() {
  return (
    <div className={styles.container}>
      <h1 className={styles.h1}>
        Welcome to my FakeStore Striper Equipment Store
      </h1>
      <button className={styles.button} type="button">
        Click me
      </button>
    </div>
  );
}

export default Intro;
