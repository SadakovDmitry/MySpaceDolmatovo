import React from "react";
import { BsZoomIn } from "react-icons/bs";
import { IoCloseOutline } from "react-icons/io5";
import { motion } from "framer-motion";
import { StaticImage } from "gatsby-plugin-image";

import Preview from "./photo/preview";
import Video from "./video";
import Slider from "./photo/slider";

import * as styles from "./post.module.scss";

function Post({ data, groups, close }) {
  const { text, attachments, copy_history, date } = data;

  const repostPostData = copy_history && copy_history.map((item) => item)[0];

  const groupInfo = groups.find((item) => item.id === Math.abs(data.from_id));
  const repostGroupInfo =
    copy_history &&
    groups.find((item) => item.id === Math.abs(repostPostData?.from_id));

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

  const links = attachments.filter((item) => item.type === "link");

  // Проверяем есть ли во вложениях фотография на обложку поста, если нет, то ставим стандартную фотографию
  const isPhoto = attachments.some((item) => item.type === "photo");
  const isVideo = attachments.some((item) => item.type === "video");
  const preview = attachments.find((item) => item.type === "photo");
  const hasText = text !== "";

  const multiplePhotos =
    attachments.filter((item) => item.type === "photo").length > 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={styles.container}
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            delay: 0.2,
            transition: 0.4,
            ease: [0.2, 0.47, 0.46, 1],
          },
        }}
        className={styles.content}
      >
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className={styles.close}
          onClick={close}
        >
          <IoCloseOutline className={styles.icon} />
        </motion.button>
        <div className={styles.attachments}>
          {isPhoto &&
            (multiplePhotos ? (
              <div className={styles.media}>
                <Slider data={attachments} />
              </div>
            ) : (
              <div className={styles.media}>
                <Preview data={preview.photo} />
              </div>
            ))}

          {copy_history &&
            copy_history
              .map((item) => item.attachments)[0]
              .filter((item) => item.type === "photo")
              .map((item, index) => {
                const { photo } = item;

                return (
                  <button className={styles.media} key={photo.id}>
                    <Preview data={photo} />
                    <div className={styles.hint}>
                      <BsZoomIn className={styles.icon} />
                    </div>
                  </button>
                );
              })}
        </div>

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

        {isVideo &&
          attachments
            .filter((item) => item.type === "video")
            .map((item, index) => {
              return (
                <Video
                  data={item.video}
                  key={`video-${index}`}
                  hasText={hasText}
                />
              );
            })}

        {text && (
          <>
            <div className={styles.header}>
              <img
                src={groupInfo.photo_100}
                className={styles.avatar}
                alt={groupInfo.name}
              />

              <div className={styles.author}>
                <a
                  href={`https://vk.com/${groupInfo.screen_name}`}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.name}
                >
                  {groupInfo.name}
                </a>
                <p className={styles.date}>{convertDate(date)}</p>
              </div>
            </div>
            <div className={styles.info}>
              <p dangerouslySetInnerHTML={{ __html: text }} />
            </div>
          </>
        )}
        {repostPostData && repostPostData.text && (
          <>
            <div className={styles.header}>
              <img
                src={repostGroupInfo.photo_100}
                className={styles.avatar}
                alt={repostGroupInfo.name}
              />

              <div className={styles.author}>
                <a
                  href={`https://vk.com/${repostGroupInfo.screen_name}`}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.name}
                >
                  {repostGroupInfo.name}
                </a>
                <p className={styles.date}>
                  {convertDate(repostPostData.date)}
                </p>
              </div>
            </div>
            <div className={styles.info}>
              <p dangerouslySetInnerHTML={{ __html: repostPostData.text }} />
            </div>
          </>
        )}
        {links.length > 0 && (
          <div className={styles.links}>
            <p>Прикрепленные ссылки:</p>
            <div className={styles.list}>
              {links.map((item, index) => {
                const { url, title } = item.link;
                return (
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href={url}
                    key={`post_link_${index}`}
                    className={styles.item}
                  >
                    {title}
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>
      <button
        aria-label="Закрыть"
        className={styles.background}
        onClick={close}
      />
    </motion.div>
  );
}

export default Post;
