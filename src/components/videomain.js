import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useIsTablet } from "../hooks/mediaQuery";

import * as styles from "../styles/layout/main.module.scss";

function Videomain() {
  const videoRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: videoRef,
    offset: ["start center", "end end"],
  });
  const isTablet = useIsTablet();

  const paddingSize = isTablet ? 20 : 50;

  const widthMax = useTransform(scrollYProgress, [0, 1], [1600, 2600]);
  const padding = useTransform(scrollYProgress, [0, 0.75], [paddingSize, 0]);
  const borderRadius = useTransform(scrollYProgress, [0.25, 0.6], [20, 0]);

  return (
    <motion.div
      style={{
        maxWidth: widthMax,
        paddingLeft: padding,
        paddingRight: padding,
      }}
      className={styles.videomain}
      ref={videoRef}
    >
      <motion.video
        style={{ borderRadius: borderRadius }}
        autoPlay
        muted
        playsInline
        loop
        className={styles.desktop}
      >
        <source src="/video/main.mp4" type="video/mp4" />
        Ваш браузер не поддерживает видео.
      </motion.video>
      <motion.video
        style={{ borderRadius: borderRadius }}
        autoPlay
        muted
        playsInline
        loop
        className={styles.mobile}
      >
        <source src="/video/mainmob.mp4" type="video/mp4" />
        Ваш браузер не поддерживает видео.
      </motion.video>
    </motion.div>
  );
}

export default Videomain;
