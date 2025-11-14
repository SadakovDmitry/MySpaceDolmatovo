import React, { useRef, useEffect } from "react";
import { Swiper, SwiperSlide, useSwiper, useSwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import cx from "classnames";

import * as styles from "./slidervideo.module.scss";

// Слайдер с видео на главную страницу
function Video({ item, setSliderProgress, swiperRef }) {
  const videoRef = useRef(null);
  const swiper = useSwiper();
  const swiperSlide = useSwiperSlide();

  const statusVideo = videoRef.current && videoRef.current.readyState;

  swiperRef.current = swiper;

  const handleTimeUpdate = () => {
    const currentTime = videoRef.current.currentTime;
    const duration = videoRef.current.duration;
    const progress = Math.round((currentTime / duration) * 100);
    setSliderProgress((prevState) => ({ ...prevState, progress: progress }));
  };

  useEffect(() => {
    // Проверяем готово ли видео для использования play() и pause()
    if (statusVideo === 4 || statusVideo === 1) {
      if (swiperSlide.isActive) {
        videoRef.current.currentTime = 0.5;
        videoRef.current.play();
      } else {
        videoRef.current.currentTime = 0.5;
        videoRef.current.pause();
      }
    }
  }, [swiperSlide.isActive, statusVideo]);

  useEffect(() => {
    setSliderProgress((prevState) => ({
      ...prevState,
      index: swiper.activeIndex,
      progress: 0,
    }));
  }, [swiper.activeIndex, setSliderProgress]);

  return (
    <video
      autoPlay={swiperSlide.isActive}
      muted
      playsInline
      onEnded={() => (swiper.isEnd ? swiper.slideTo(0) : swiper.slideNext())}
      onTimeUpdate={handleTimeUpdate}
      ref={videoRef}
    >
      <source src={item} type="video/mp4" />
      Ваш браузер не поддерживает видео.
    </video>
  );
}

function Slidervideo({ videos, setSliderProgress, swiperRef }) {
  console.log(videos);
  return (
    <Swiper
      spaceBetween={30}
      effect={"fade"}
      modules={[EffectFade]}
      className={cx("mySwiper", styles.container)}
    >
      {videos.map((item, index) => {
        return (
          <SwiperSlide
            className={cx(styles.slide, styles.mobile)}
            key={`mobvideo_on_slide_${index}`}
          >
            <Video
              item={item}
              setSliderProgress={setSliderProgress}
              swiperRef={swiperRef}
            />
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}

export default Slidervideo;
