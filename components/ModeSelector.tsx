'use client'

import React from "react";
import styles from './ModeSelector.module.scss'
import modes from "@/data/ModeButtons";
import { useState } from "react";
import { useGameStore } from "@/store/gameStore";

 
export default function ModeSelector() {
  const {mode, setMode} = useGameStore();

  return (
    <>
      <div className={styles.home__greet_block}>
        <h1 className={styles.greet__title}>Memory Game</h1>
        <p className={styles.greet__description}>
          Test your memory with this fun card matching game!
        </p>
      </div>
      <div className={styles.home__mode_block}>
        {modes.map((index) => (
          <div key={index.id} className={styles.modeButton} onClick={() => setMode(index.name.toLowerCase())}>
            <span className={styles.modeButton__icon}>{index.icon}</span>
            <h2 className={styles.modeButton__title}>{index.name}</h2>
            <p className={styles.modeButton__description}>
              {index.description}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}


