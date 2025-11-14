import React from "react";
import { motion } from "framer-motion";
import { StaticImage } from "gatsby-plugin-image";

import Preview from "./photo/preview";
import Videopreview from "./photo/videoPreview";

import * as styles from "./postshort.module.scss";

function Postshort({ data, groups, setOpen }) {
  const { attachments, date } = data;

  const groupInfo = groups.find((item) => item.id === Math.abs(data.from_id));

  function convertDate(dateString) {
    const date = new Date(dateString * 1000);
    const monthNames = [
      "января",
      "февраля",
      "марта",
      "апреля",
      "мая",
      "июня",
      "июля",
      "августа",
      "сентября",
      "октября",
      "ноября",
      "декабря",
    ];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();

    const formatted = `${date.getDate()} ${month} ${year}`;

    return formatted;
  }

  // Проверяем есть ли во вложениях фотография на обложку поста, если нет, то ставим стандартную фотографию
  const isPhoto = attachments.some((item) => item.type === "photo");
  const isVideo = attachments.some((item) => item.type === "video");
  const isLink =
    attachments.some((item) => item.type === "link") && !(isPhoto || isVideo);
  const preview = attachments.find((item) => item.type === "photo");

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={styles.container}
      onClick={() => {
        if (isLink) {
          window.open(data.attachments[0].link.url);
        } else {
          setOpen({ data: data, groups: groups, status: true });
        }
      }}
    >
      {!(isPhoto || isVideo) && (
        <div className={styles.media}>
          <StaticImage
            src="../../images/preview.jpg"
            alt="Мое пространство загородные дома"
            className={styles.preview}
            objectFit="cover"
          />
        </div>
      )}

      {isPhoto && (
        <div className={styles.media}>
          <Preview data={preview.photo} />
        </div>
      )}

      {isVideo && (
        <div className={styles.media}>
          <Videopreview data={data.attachments[0].video} />
        </div>
      )}

      {groupInfo && (
        <>
          <div className={styles.header}>
            <div className={styles.author}>
              <a
                href={`https://vk.com/${groupInfo.screen_name}`}
                target="_blank"
                rel="noreferrer"
                className={styles.name}
              >
                Мое пространство | Загородные дома
              </a>
              <p className={styles.date}>{convertDate(date)}</p>
            </div>
          </div>
        </>
      )}
    </motion.button>
  );
}

export default Postshort;
