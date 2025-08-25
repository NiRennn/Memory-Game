'use client'

import styles from "./page.module.scss";
import Classic from "@/modes/classic/Classic";
import Numbers from "@/modes/numbers/Numbers";
import Speed from "@/modes/speed/Speed";
import ModeSelector from "@/components/ModeSelector";
import { useGameStore } from "@/store/gameStore";

export default function Home() {
  const { mode } = useGameStore();

  return (
    <div className={styles.page}>
      {!mode && <ModeSelector />}
      {mode === "classic" && <Classic/>}
      {mode === "speed" && <Speed/>}
      {mode === "numbers" && <Numbers/>}
      <div className={styles.home__settings_block}></div>
    </div>
  );
}
