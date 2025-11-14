import React from "react";
import { motion } from "framer-motion";
import { IoCloseOutline } from "react-icons/io5";

import * as styles from "./map.module.scss";

function Map({ close, url }) {
  return (
    <div className={styles.container}>
      <motion.div
        animate={{
          y: 0,
          opacity: 1,
          transition: {
            duration: 0.4,
            ease: [0.24, 0.68, 0.79, 0.96],
          },
        }}
        initial={{ opacity: 0, y: 20 }}
        className={styles.block}
      >
        <iframe title="Карта поселка" src={url} allowFullScreen={true} />
        <button className={styles.close} onClick={close}>
          <p>Закрыть карту</p>
          <IoCloseOutline className={styles.icon} />
        </button>
      </motion.div>
      <motion.div
        animate={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        className={styles.background}
        onClick={close}
      />
    </div>
  );
}

export default Map;
