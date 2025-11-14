import React, { useState, useRef, useEffect } from "react";
import { motion, useWillChange } from "framer-motion";
import { IoPlayCircle } from "react-icons/io5";

import * as styles from "./photo.module.scss";

function VideoPreview({ data }) {
  const containerRef = useRef(null);
  const [imgWidth, setImgWidth] = useState();
  const [imageLoad, setImageLoad] = useState(false);

  const willChange = useWillChange();

  useEffect(() => {
    let widthContainer = containerRef.current.offsetWidth * 2;
    let sortable = [];
    let widthImage = 0;

    for (var sizes in data.image) {
      sortable.push(data.image[sizes].width);
      sortable.sort(function (a, b) {
        return a - b;
      });
    }

    widthImage = sortable.filter((item) => item < widthContainer).pop();

    setImgWidth(widthImage);
  }, [data.image, containerRef]);

  const image = data.image.find((item) => item.width === imgWidth);

  return (
    <div ref={containerRef} className={styles.container}>
      <motion.div
        animate={{
          opacity: imageLoad ? 0 : 1,
          transition: { delay: 0.25, duration: 0.3 },
          transitionEnd: { display: "flex" },
        }}
        style={{ willChange }}
        className={styles.substrate}
      />
      {image && (
        <>
          <img
            width={containerRef.current.offsetWidth}
            src={image.url}
            loading="lazy"
            onLoad={() => setImageLoad(true)}
            alt="Вебстудия Hey Coddes"
          />
          <IoPlayCircle className={styles.play} />
        </>
      )}
    </div>
  );
}

export default VideoPreview;
