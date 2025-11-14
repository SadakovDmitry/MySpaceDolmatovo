import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  IoCloseOutline,
  IoVolumeMuteOutline,
  IoVolumeHighOutline,
} from "react-icons/io5";
import { useIsMobile } from "../hooks/mediaQuery";
import cx from "classnames";

import * as styles from "./story.module.scss";

function Video({
  mobileVideo,
  desktopVideo,
  active,
  isEnd,
  setSliderProgress,
  volume,
  open,
}) {
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);

  const isMobile = useIsMobile();

  const handleTimeUpdate = () => {
    const currentTime = videoRef.current.currentTime;
    const duration = videoRef.current.duration;
    const progress = Math.round((currentTime / duration) * 100);
    setSliderProgress((prevState) => ({ ...prevState, progress: progress }));
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;

      if (videoReady && active && open) {
        videoRef.current.play();
      }
    }
  }, [videoReady, active, open]);

  return (
    <>
      <video
        autoPlay
        playsInline
        onCanPlay={() => setVideoReady(true)}
        muted={!volume}
        onEnded={() =>
          isEnd
            ? setSliderProgress({ index: 0, progress: 0 })
            : setSliderProgress((prev) => ({
                index: prev.index + 1,
                progress: 0,
              }))
        }
        onTimeUpdate={handleTimeUpdate}
        ref={videoRef}
      >
        {isMobile ? (
          <source src={mobileVideo} type="video/mp4" />
        ) : (
          <source src={desktopVideo} type="video/mp4" />
        )}
        Ваш браузер не поддерживает видео.
      </video>
      <div
        className={cx(styles.background, videoReady && styles.transparent)}
      />
    </>
  );
}

function Story({ videos, label, close, open }) {
  const [volume, setVolume] = useState(false);
  const [sliderProgress, setSliderProgress] = useState({
    index: 0,
    progress: 0,
  });

  return (
    <motion.div
      animate={{ opacity: open ? 1 : 0 }}
      className={cx(styles.container, open && styles.visible)}
    >
      <div className={styles.story}>
        {Array.from({ length: videos.desktop.length }).map((_, index) => {
          const activeSlide = sliderProgress.index === index;
          const isEnd = videos.desktop.length - 1 === index;

          return (
            <div
              className={cx(
                styles.slide,
                sliderProgress.index === index && styles.visible
              )}
              key={`slide_${index}`}
            >
              <Video
                mobileVideo={videos.mobile[index]}
                desktopVideo={videos.desktop[index]}
                setSliderProgress={setSliderProgress}
                volume={volume}
                active={activeSlide}
                isEnd={isEnd}
                open={open}
                index={index}
              />
              <div className={styles.text}>
                <p className={styles.title}>{label[index].title}</p>
                <div dangerouslySetInnerHTML={{ __html: label[index].text }} />
              </div>
            </div>
          );
        })}

        <div className={styles.pagination}>
          <button
            aria-label="Предыдущая история"
            className={styles.prev}
            onClick={() =>
              sliderProgress.index !== 0 &&
              setSliderProgress({
                index: sliderProgress.index - 1,
                progress: 0,
              })
            }
          />
          <button
            aria-label="Следующая история"
            className={styles.next}
            onClick={() =>
              sliderProgress.index !== videos.desktop.length - 1 &&
              setSliderProgress({
                index: sliderProgress.index + 1,
                progress: 0,
              })
            }
          />
        </div>

        <div className={styles.navigate}>
          {Array.from({ length: videos.desktop.length }).map((_, index) => {
            return (
              <button
                className={cx(
                  styles.item,
                  index === sliderProgress.index && styles.active
                )}
                onClick={() => setSliderProgress({ index: index, progress: 0 })}
                key={`progress_slide_${index}`}
              >
                <div transition={{ duration: 0.4 }} className={styles.line}>
                  <motion.div
                    className={styles.progress}
                    animate={{
                      width:
                        index === sliderProgress.index
                          ? `${sliderProgress.progress}%`
                          : "0%",
                      transition: { ease: "linear", duration: 0.6 },
                    }}
                  />
                </div>
                <div
                  className={cx(
                    styles.title,
                    index === sliderProgress.index && styles.active
                  )}
                >
                  {label[index].title}
                </div>
              </button>
            );
          })}
        </div>

        <div className={styles.settings}>
          <button className={styles.button} onClick={close}>
            <IoCloseOutline className={styles.icon} />
          </button>
          <button className={styles.button} onClick={() => setVolume(!volume)}>
            {volume ? (
              <IoVolumeHighOutline className={styles.icon} />
            ) : (
              <IoVolumeMuteOutline className={styles.icon} />
            )}
          </button>
        </div>

        <div className={styles.loader}>
          <span className={styles.figure} />
          <p>Загружаем видео...</p>
        </div>
      </div>
    </motion.div>
  );
}

export default Story;
