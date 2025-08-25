"use client";

import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import styles from "./GameField.module.scss";
import tiles from "@/data/Tiles";
import Image from "next/image";

function shuffleArray<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function GameField() {
const [shuffledTiles] = useState(() => shuffleArray(tiles));
  const tileRefs = useRef<HTMLDivElement[]>([]);
  const [started, setStarted] = useState(false);
  const [locked, setLocked] = useState(true);

  const flipTile = (index: number) => {
    if (locked) return;
    const tile = tileRefs.current[index];
    if (!tile) return;

    gsap.to(tile, {
      duration: 0.4,
      rotateY: "+=180",
      ease: "power2.inOut",
    });
  };

  const startGame = () => {
    if (started) return;
    setStarted(true);
    setLocked(true);

    tileRefs.current.forEach((tile) => {
      if (!tile) return;
      gsap.to(tile, {
        duration: 0.6,
        rotateY: "+=180",
        ease: "power2.inOut",
      });
    });

    setTimeout(() => {
      tileRefs.current.forEach((tile) => {
        if (!tile) return;
        gsap.to(tile, {
          duration: 0.6,
          rotateY: "+=180",
          ease: "power2.inOut",
        });
      });
      setLocked(false);
    }, 5000);
  };

  return (
    <div className={styles.gameContainer}>
      <div className={styles.header}>
                <button className={styles.startButton} >
          Back
        </button>
        <h1>Classic Mode</h1>
        <button className={styles.startButton} onClick={startGame}>
          Start
        </button>
      </div>

      <div className={styles.gameField}>
        {shuffledTiles.map((tile, index) => (
          <div
            key={tile.id}
            className={`${styles.tile} ${locked ? styles.disabled : ""}`}
            ref={(el) => {
              if (el) tileRefs.current[index] = el;
            }}
            onClick={() => flipTile(index)}
          >
            <div className={`${styles.tileFace} ${styles.back}`}>
              <Image
                src="/icons/logo.svg"
                alt="Logo"
                width={80}
                height={80}
                className={styles.logo}
                style={{ objectFit: "contain" }}
              />
            </div>
            <div
              className={`${styles.tileFace} ${styles.front}`}
              style={{ backgroundColor: tile.color }}
            >
              {tile.name}
            </div>
          </div>
        ))}
      </div>
      <div></div>
    </div>
  );
}
