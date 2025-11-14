import React from "react";
import { getImage, GatsbyImage } from "gatsby-plugin-image";
import { useStaticQuery, graphql } from "gatsby";
import { AnimatePresence, motion } from "framer-motion";
import cx from "classnames";
import { IoArrowForwardSharp, IoWalk, IoFlashSharp } from "react-icons/io5";

import * as styles from "./houseslist.module.scss";

function Houseslist({ data, currentPlace, setCurrentPlace, setHouseData }) {
  const dataPlace = useStaticQuery(graphql`
    query {
      allHousesJson {
        nodes {
          place
        }
      }
    }
  `);

  const uniquePlaces = [];

  dataPlace.allHousesJson.nodes.forEach((item) => {
    item.place.forEach((place) => {
      if (!uniquePlaces.includes(place)) {
        uniquePlaces.push(place);
      }
    });
  });

  const filteredData = currentPlace
    ? data.filter((item) => item.node.place.includes(currentPlace))
    : data;

  const variantsDesktop = {
    initial: { opacity: 0, x: -25 },
    animate: {
      opacity: 1,
      x: 0,
      transition: { delay: 0.2, duration: 0.3 },
    },
    exit: { opacity: 0, scale: 0.75, x: -25 },
  };

  // Функция для получения строки типа "3-5 мин" для домов с несколькими поселками, соответственно и несколькими вариантами времени до них
  function timeToPlace(times) {
    // Записываем в новый массив только минуты, чтобы не сортировать основной массив с Near не путав их порядок
    const timesMassive = times.map((item) => item.time);

    let sortedTimes = timesMassive.sort((a, b) => a - b);

    const smallestTime = sortedTimes[0];
    const largestTime = sortedTimes[sortedTimes.length - 1];

    return `${smallestTime}-${largestTime} мин`;
  }

  return (
    <div className={styles.container}>
      <div className={styles.filter}>
        <button
          className={cx(styles.button, currentPlace === null && styles.active)}
          onClick={() => setCurrentPlace(null)}
        >
          <p>Все дома</p>
          {currentPlace === null ? (
            <motion.div className={styles.background} layoutId="active" />
          ) : null}
        </button>

        {uniquePlaces.map((item, index) => {
          return (
            <button
              className={cx(
                styles.button,
                item === currentPlace && styles.active
              )}
              key={`place_${index}`}
              onClick={() => setCurrentPlace(item)}
            >
              <p>{item} дачи</p>
              {item === currentPlace ? (
                <motion.div className={styles.background} layoutId="active" />
              ) : null}
            </button>
          );
        })}
      </div>
      <div className={styles.houses}>
        <AnimatePresence initial={false} mode="popLayout">
          {filteredData.map((item) => {
            const { jsonId, name, place, cost, preview, near, newproject } =
              item.node;

            let indexCost = currentPlace
              ? place.indexOf(currentPlace)
              : place.length - 1;

            const imageData = getImage(preview.childImageSharp.gatsbyImageData);
            const placeText = place.map((item, index) => {
              if (index === place.length - 1) {
                return `${item} дачи`;
              } else return `${item}, `;
            });

            return (
              <motion.button
                layoutId={`house${jsonId}`}
                layout="position"
                variants={variantsDesktop}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { delay: 0.2, duration: 0.3 },
                }}
                exit={{ opacity: 0, scale: 0.75 }}
                className={styles.item}
                key={`house${jsonId}`}
                onClick={() => setHouseData(item.node)}
              >
                <div className={styles.title}>
                  <h3 className={styles.name}>{name}</h3>
                  <div className={styles.params}>
                    <p className={styles.place}>
                      {currentPlace ? `${currentPlace} дачи` : placeText}
                    </p>
                    {newproject && (
                      <div className={styles.newproject}>
                        <IoFlashSharp className={styles.icon} />
                        <p>новый проект</p>
                      </div>
                    )}
                    <div
                      className={styles.near}
                      data-title={
                        currentPlace === null && place.length > 1
                          ? "Пешком до остановки/станции"
                          : near[indexCost].hint
                      }
                    >
                      <IoWalk className={styles.icon} />
                      <p>
                        {currentPlace === null && place.length > 1
                          ? timeToPlace(near)
                          : `${near[indexCost].time} мин`}
                      </p>
                    </div>
                  </div>
                </div>
                <div className={styles.preview}>
                  <GatsbyImage
                    image={imageData}
                    alt={`Дом ${place}`}
                    className={styles.image}
                  />
                </div>
                <div className={styles.cost}>
                  <h3>
                    {currentPlace === null && place.length > 1 && `от `}
                    {cost[indexCost].long}{" "}
                  </h3>
                  <div className={styles.hint}>
                    <p className={styles.text}>Подробнее</p>
                    <IoArrowForwardSharp className={styles.icon} />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Houseslist;
