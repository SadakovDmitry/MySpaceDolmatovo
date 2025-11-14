import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import { motion } from "framer-motion";
import { getImage, GatsbyImage, StaticImage } from "gatsby-plugin-image";

import * as styles from "./house.module.scss";

function House({ data, currentPlace, close }) {
  const { name, cost, about, plans, place, detail, otherHouse } = data;

  let indexCost = currentPlace ? place.indexOf(currentPlace) : place.length - 1;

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
        exit={{ opacity: 0 }}
        className={styles.block}
      >
        <div className={styles.content}>
          <div className={styles.head}>
            <div className={styles.info}>
              <h2>
                Проект {name}
                <br />
                <span className={styles.green}>
                  {currentPlace === null && place.length > 1 && `от `}
                  {cost[indexCost].short}
                </span>
              </h2>

              <div className={styles.detail}>
                <p>{about.main}</p>
                <div className={styles.time}>
                  <p className={styles.text}>{about.second}</p>
                </div>
              </div>
            </div>
            <div className={styles.photo}>
              <GatsbyImage
                image={data.preview.childImageSharp.gatsbyImageData}
                className={styles.image}
                alt={`Проект ${name}`}
              />
            </div>
          </div>
          <div className={styles.plan}>
            <div className={styles.map}>
              {plans.map((item, index) => {
                const imageData = getImage(
                  item.childImageSharp.gatsbyImageData
                );

                return (
                  <GatsbyImage
                    image={imageData}
                    alt={`План дома в поселке ${name}`}
                    key={`map_${index}`}
                    objectFit="contain"
                    className={styles.image}
                  />
                );
              })}
            </div>
            <div className={styles.list}>
              {detail.map((item, index) => {
                const { title, list } = item;

                return (
                  <div key={`list_item_${index}`}>
                    <p className={styles.title}>{title}</p>
                    <ul>
                      {list.map((item, index) => {
                        return <li key={`item_${index}`}>{item}</li>;
                      })}
                    </ul>
                  </div>
                );
              })}
              <div>
                <p className={styles.title}>ПРОИЗВОДСТВО КЕССОНОВ И ПОГРЕБОВ</p>
                <StaticImage
                  src="../images/logozemlyak.png"
                  alt="Логотип Земляк"
                  width={200}
                  placeholder="none"
                  className={styles.logo}
                />
                <ul>
                  <li>Усиленный полипропилен европейского производства;</li>
                  <li>
                    Технология невидимых швов — реализована на чешских станках
                    ЧПУ;
                  </li>
                  <li>Увеличенный срок эксплуатации.</li>
                </ul>
              </div>
            </div>
          </div>
          {otherHouse && (
            <>
              <div className={styles.head}>
                <div className={styles.info}>
                  <h2>
                    Проект {otherHouse.name}
                    <br />
                    <span className={styles.green}>
                      {currentPlace === null && `от `}
                      {otherHouse.cost[indexCost].short}
                    </span>
                  </h2>

                  <div className={styles.detail}>
                    <p>{otherHouse.about.main}</p>
                    <div className={styles.time}>
                      <p className={styles.text}>{otherHouse.about.second}</p>
                    </div>
                  </div>
                </div>
                <div className={styles.photo}>
                  <GatsbyImage
                    image={otherHouse.preview.childImageSharp.gatsbyImageData}
                    className={styles.image}
                    alt={`Проект ${name}`}
                  />
                </div>
              </div>
              <div className={styles.plan}>
                <div className={styles.map}>
                  {otherHouse.plans.map((item, index) => {
                    const imageData = getImage(
                      item.childImageSharp.gatsbyImageData
                    );

                    return (
                      <GatsbyImage
                        image={imageData}
                        alt={`План дома в поселке ${name}`}
                        key={`map_${index}`}
                        objectFit="contain"
                        className={styles.image}
                      />
                    );
                  })}
                </div>
                <div className={styles.list}>
                  {otherHouse.detail.map((item, index) => {
                    const { title, list } = item;

                    return (
                      <div key={`list_item_${index}`}>
                        <p className={styles.title}>{title}</p>
                        <ul>
                          {list.map((item, index) => {
                            return <li key={`item_${index}`}>{item}</li>;
                          })}
                        </ul>
                      </div>
                    );
                  })}
                  <div>
                    <p className={styles.title}>
                      ПРОИЗВОДСТВО КЕССОНОВ И ПОГРЕБОВ
                    </p>
                    <StaticImage
                      src="../images/logozemlyak.png"
                      alt="Логотип Земляк"
                      width={200}
                      placeholder="none"
                      className={styles.logo}
                    />
                    <ul>
                      <li>Усиленный полипропилен европейского производства;</li>
                      <li>
                        Технология невидимых швов — реализована на чешских
                        станках ЧПУ;
                      </li>
                      <li>Увеличенный срок эксплуатации.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        <button className={styles.close} onClick={close}>
          <IoCloseOutline className={styles.icon} />
        </button>
      </motion.div>
      <motion.div
        animate={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        exit={{ opacity: 0 }}
        className={styles.background}
        onClick={close}
      />
    </div>
  );
}

export default House;
