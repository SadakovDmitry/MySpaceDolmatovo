import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { IoArrowBackSharp, IoArrowForwardSharp } from "react-icons/io5";
import cx from "classnames";

import Preview from "./preview";

import * as styles from "./slider.module.scss";

function Slider({ data }) {
  const sliderRef = useRef(null);
  const [status, setStatus] = useState({
    isStart: true,
    isEnd: false,
  });

  const handlePrev = () => {
    if (sliderRef.current && sliderRef.current.swiper) {
      sliderRef.current.swiper.slidePrev();
    }
  };

  const handleNext = () => {
    if (sliderRef.current && sliderRef.current.swiper) {
      sliderRef.current.swiper.slideNext();
    }
  };

  return (
    <Swiper
      spaceBetween={2}
      slidesPerView={1.02}
      className={styles.slider}
      onSlideChange={(e) =>
        setStatus({
          isStart: e.isBeginning,
          isEnd: e.isEnd,
        })
      }
      ref={sliderRef}
    >
      {data
        .filter((item) => item.type === "photo")
        .map((item, index) => {
          return (
            <SwiperSlide key={`slide_preview_${index}`} className={styles.item}>
              <Preview data={item.photo} />
            </SwiperSlide>
          );
        })}

      <button
        className={cx(styles.prev, status.isStart && styles.hidden)}
        onClick={handlePrev}
      >
        <IoArrowBackSharp className={styles.icon} />
      </button>
      <button
        className={cx(styles.next, status.isEnd && styles.hidden)}
        onClick={handleNext}
      >
        <IoArrowForwardSharp className={styles.icon} />
      </button>
    </Swiper>
  );
}

export default Slider;
