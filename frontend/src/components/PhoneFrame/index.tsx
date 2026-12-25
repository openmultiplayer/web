import React, { type ReactNode } from "react";

import styles from "./styles.module.css";

// Turns the phone in the homepage hero on or off.
export const SHOW_PHONE = true;

// An Android phone: a punch-hole camera and power and volume keys on the right. The
// status bar and navigation buttons are drawn by the screen inside.
const PhoneFrame = ({ children }: { children?: ReactNode }): React.ReactElement => (
  <div className={styles.phone}>
    <span className={styles.volume} aria-hidden="true" />
    <span className={styles.power} aria-hidden="true" />
    <div className={styles.screen}>
      <span className={styles.camera} aria-hidden="true" />
      {children ?? (
        <div className={styles.placeholder}>
          <img src="/images/launcher/omp.png" width={44} height={44} alt="" />
        </div>
      )}
    </div>
  </div>
);

export default PhoneFrame;
