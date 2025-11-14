import React, { useState } from "react";
import cx from "classnames";

import * as styles from "./video.module.scss";

function Video({ data, hasText }) {
  const video = `https://vk.com/video_ext.php?oid=${data.owner_id}&id=${data.id}&hd=1`;
  const [ready, setReady] = useState(false);

  return (
    <div className={cx(styles.container, hasText && styles.wide)}>
      <div className={cx(styles.loader, ready && styles.hidden)}>
        <span className={styles.figure} />
        <p>Загружаем видео...</p>
      </div>

      <iframe
        title="Видео"
        src={video}
        width="100%"
        height="100%"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture;"
        frameBorder="0"
        allowFullScreen
        onLoad={() => setReady(true)}
      />
    </div>
  );
}

export default Video;
