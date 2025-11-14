import React, { useState, useEffect } from "react";
import { StaticImage, GatsbyImage, getImage } from "gatsby-plugin-image";
import { useStaticQuery, graphql, Link } from "gatsby";
import { IoArrowForwardSharp } from "react-icons/io5";
import { AnimatePresence, motion } from "framer-motion";
import { useStateContext } from "../components/context";
import cx from "classnames";

import MetaTag from "../components/metaTag";
import Callback from "../components/callback";
import House from "../components/house";
import Videomain from "../components/videomain";
import Houseslist from "../components/houseslist";
import Postshort from "../components/blog/postshort";
import Post from "../components/blog/post";
import Form from "../components/form";

import * as global from "../styles/global.module.scss";
import * as styles from "../styles/layout/main.module.scss";

const IndexPage = () => {
  const { posts } = useStateContext();

  const [firstScreen, setFirstScreen] = useState(true);
  const [houseData, setHouseData] = useState(null);
  const [currentPlace, setCurrentPlace] = useState(null);
  const [postOpen, setPostOpen] = useState({
    data: null,
    groups: null,
    status: false,
  });
  const [callback, setCallback] = useState({
    title: "",
    description: "",
    name: "",
    open: false,
  });

  const locked =
    houseData !== null || callback.open || postOpen.status ? true : false;

  useEffect(() => {
    if (locked) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [locked]);

  const toggleFirstScreen = () => {
    setFirstScreen((prev) => !prev);
  };

  useEffect(() => {
    const timer = setTimeout(toggleFirstScreen, 8000);

    return () => {
      clearTimeout(timer);
    };
  }, [firstScreen]);

  const combinedData = useStaticQuery(graphql`
    query {
      allHousesJson {
        edges {
          node {
            jsonId
            name
            near {
              time
              hint
            }
            newproject
            place
            cost {
              long
              short
            }
            about {
              main
              second
            }
            detail {
              title
              list
            }
            plans {
              childImageSharp {
                gatsbyImageData(
                  formats: [WEBP, JPG]
                  jpgOptions: { progressive: true }
                  placeholder: DOMINANT_COLOR
                  quality: 85
                  width: 600
                )
              }
            }
            preview {
              childImageSharp {
                gatsbyImageData(
                  formats: [WEBP, JPG]
                  jpgOptions: { progressive: true }
                  placeholder: DOMINANT_COLOR
                  quality: 85
                  width: 600
                )
              }
            }
            otherHouse {
              name
              place
              cost {
                long
                short
              }
              about {
                main
                second
              }
              detail {
                title
                list
              }
              plans {
                childImageSharp {
                  gatsbyImageData(
                    formats: [WEBP, JPG]
                    jpgOptions: { progressive: true }
                    placeholder: DOMINANT_COLOR
                    quality: 85
                    width: 600
                  )
                }
              }
              preview {
                childImageSharp {
                  gatsbyImageData(
                    formats: [WEBP, JPG]
                    jpgOptions: { progressive: true }
                    placeholder: DOMINANT_COLOR
                    quality: 85
                    width: 600
                  )
                }
              }
            }
          }
        }
      }
      allOffersJson {
        edges {
          node {
            name
            slug
            previewCard {
              childImageSharp {
                gatsbyImageData(
                  formats: [WEBP, JPG]
                  jpgOptions: { progressive: true }
                  placeholder: DOMINANT_COLOR
                  quality: 75
                  width: 500
                )
              }
            }
          }
        }
      }
      allProjectsJson {
        edges {
          node {
            name
            time
            previewCard {
              childImageSharp {
                gatsbyImageData(
                  formats: [WEBP, JPG]
                  jpgOptions: { progressive: true }
                  placeholder: DOMINANT_COLOR
                  quality: 85
                  width: 600
                )
              }
            }
          }
        }
      }
    }
  `);

  const housesData = combinedData.allHousesJson.edges;
  const offersData = combinedData.allOffersJson.edges;
  const projectsData = combinedData.allProjectsJson.edges;

  return (
    <>
      <section className={global.section}>
        <AnimatePresence initial={false} mode="popLayout">
          {firstScreen ? (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key="mainscreen"
              className={styles.main}
            >
              <div className={styles.content}>
                <div className={styles.title}>
                  <motion.h1
                    initial={{ y: -35, opacity: 0 }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.6, delay: 0.2 },
                    }}
                    exit={{
                      y: 10,
                      opacity: 0,
                      transition: { duration: 0.3, delay: 0.1 },
                    }}
                    transition={{ ease: [0, 0, 0, 1] }}
                  >
                    Готовые дома
                    <br /> и земельные участки
                  </motion.h1>
                  <motion.p
                    initial={{ y: -15, opacity: 0 }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.6, delay: 0.4 },
                    }}
                    exit={{
                      y: 15,
                      opacity: 0,
                      transition: { duration: 0.3 },
                    }}
                    transition={{ ease: [0, 0, 0, 1] }}
                    className={styles.subtitle}
                  >
                    от 0,5 млн ₽
                  </motion.p>
                </div>
                <motion.button
                  initial={{ x: -15, opacity: 0, pointerEvents: "none" }}
                  animate={{
                    x: 0,
                    opacity: 1,
                    transition: { duration: 0.6, delay: 0.6 },
                    pointerEvents: "auto",
                  }}
                  exit={{
                    x: 20,
                    opacity: 0,
                    pointerEvents: "none",
                    transition: { duration: 0.2 },
                  }}
                  transition={{ ease: [0, 0, 0, 1] }}
                  className={styles.link}
                  onClick={() => setFirstScreen(false)}
                >
                  <p className={styles.label}>Льготная ипотека</p>
                  <IoArrowForwardSharp className={styles.icon} />
                </motion.button>
              </div>

              <div className={cx(styles.background, styles.tintingbottom)}>
                <StaticImage
                  src="../images/preview.jpg"
                  alt="Дом у реки"
                  width={800}
                  placeholder="dominantColor"
                  quality={85}
                  loading="eager"
                  aspectRatio={16 / 9}
                  className={styles.image}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1, transition: { delay: 0.2 } }}
              exit={{ opacity: 0 }}
              key="mortgagescreen"
              className={styles.main}
            >
              <div className={styles.content}>
                <div className={styles.title}>
                  <motion.h1
                    initial={{ y: -35, opacity: 0 }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.6, delay: 0.2 },
                    }}
                    exit={{
                      y: 10,
                      opacity: 0,
                      transition: { duration: 0.3, delay: 0.1 },
                    }}
                    transition={{ ease: [0, 0, 0, 1] }}
                  >
                    Продлеваем
                    <br />
                    льготную ипотеку
                  </motion.h1>
                  <motion.p
                    initial={{ y: -15, opacity: 0 }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.6, delay: 0.4 },
                    }}
                    exit={{
                      y: 15,
                      opacity: 0,
                      transition: { duration: 0.3 },
                    }}
                    transition={{ ease: [0, 0, 0, 1] }}
                    className={styles.subtitle}
                  >
                    Компенсируем процентную ставку
                    <br /> по всей сумме кредита до 8% на год
                  </motion.p>
                </div>
                <motion.button
                  initial={{ x: -15, opacity: 0, pointerEvents: "none" }}
                  animate={{
                    x: 0,
                    opacity: 1,
                    transition: { duration: 0.6, delay: 0.6 },
                    pointerEvents: "auto",
                  }}
                  exit={{
                    x: 20,
                    opacity: 0,
                    pointerEvents: "none",
                    transition: { duration: 0.2 },
                  }}
                  transition={{ ease: [0, 0, 0, 1] }}
                  className={styles.link}
                  onClick={() => setFirstScreen(true)}
                >
                  <p className={styles.label}>Главная страница</p>
                  <IoArrowForwardSharp className={styles.icon} />
                </motion.button>
              </div>

              <div className={cx(styles.background, styles.tintingbottom)}>
                <StaticImage
                  src="../images/1-3.jpg"
                  alt="Дом у реки"
                  width={800}
                  placeholder="dominantColor"
                  quality={85}
                  loading="eager"
                  aspectRatio={16 / 9}
                  className={styles.image}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section id="offers" className={global.section}>
        <div className={global.container}>
          <h2 className={styles.title}>Предложения</h2>
          <div className={global.line} />
          <div className={styles.offers}>
            <Link className={styles.special} to="/flora">
              <div className={styles.info}>
                <h2 className={styles.title}>
                  Готовый дом с отделкой в 20 км от МКАД за 15 млн.
                </h2>
                <h3 className={styles.subtitle}>
                  Посёлок Флора - Мое пространство
                </h3>
              </div>
              <div className={styles.detail}>
                <div className={styles.text}>
                  <p>Подробнее</p>
                </div>
                <div className={styles.icon}>
                  <IoArrowForwardSharp className={styles.svg} />
                </div>
              </div>
              <div className={cx(styles.background, styles.tintingtop)}>
                <StaticImage
                  src="../images/florabutton.jpg"
                  alt={`Поселок Флора`}
                  className={styles.image}
                />
              </div>
            </Link>
            {offersData
              .filter((item) => item.node.slug !== "flora")
              .map((item, index) => {
                const { name, slug, previewCard } = item.node;
                const imageData = getImage(
                  previewCard.childImageSharp.gatsbyImageData
                );

                return (
                  <Link
                    to={`/${slug}`}
                    className={styles.link}
                    key={`house_${index + 1}`}
                  >
                    <h2>{name}</h2>

                    <div className={styles.detail}>
                      <div className={styles.text}>
                        <p>Подробнее</p>
                      </div>
                      <div className={styles.icon}>
                        <IoArrowForwardSharp className={styles.svg} />
                      </div>
                    </div>
                    <div className={cx(styles.background, styles.tintingtop)}>
                      <GatsbyImage
                        image={imageData}
                        alt={`Поселок ${name}`}
                        className={styles.image}
                      />
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      <Videomain />

      <section id="houses" className={global.section}>
        <div className={global.container}>
          <h2>Дома</h2>
          <Houseslist
            data={housesData}
            currentPlace={currentPlace}
            setCurrentPlace={setCurrentPlace}
            setHouseData={setHouseData}
          />
        </div>
      </section>
      <section id="projects" className={global.section}>
        <div className={global.container}>
          <h2>Реализованные проекты</h2>
          <div className={global.line} />
          <div className={styles.projects}>
            {projectsData.map((item, index) => {
              const { name, time, previewCard } = item.node;
              const imageData = getImage(
                previewCard.childImageSharp.gatsbyImageData
              );

              return (
                <div className={styles.item} key={`project_${index}`}>
                  <h2>{name}</h2>
                  <div className={styles.time}>
                    <p className={styles.text}>{time}</p>
                  </div>
                  <div className={cx(styles.background, styles.tintingtop)}>
                    <GatsbyImage
                      image={imageData}
                      alt={`Реализованный проект ${name}`}
                      className={styles.image}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={global.section}>
        <div className={global.container}>
          <h2>Рассказываем о наших поселках</h2>
          <div className={global.line} />
          <div className={styles.blog}>
            <div className={styles.info}>
              <p className={styles.title}>
                Делимся последними новостями, историями из жизни и последней
                информацией в нашем блоге
              </p>
              <Link to="/blog" className={styles.link}>
                <p className={styles.label}>Читать больше</p>
                <IoArrowForwardSharp className={styles.icon} />
              </Link>
            </div>
            <div className={styles.list}>
              {posts?.items.slice(0, 4).map((item) => {
                return (
                  <Postshort
                    data={item}
                    groups={posts.groups}
                    setOpen={setPostOpen}
                    key={`post${item.id}`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className={global.section}>
        <div className={global.container}>
          <Callback
            setCallback={() =>
              setCallback({
                id: "form_viewing",
                title: "Оставить заявку",
                description:
                  "Отправим презентацию, а так же наш специалист перезвонит вам для уточнения всех деталей",
                name: "Скачать презентацию",
                presentation: "/pdf/prostranstvo.pdf",
                open: true,
              })
            }
          />
        </div>
      </section>

      {houseData && (
        <House
          data={houseData}
          currentPlace={currentPlace}
          close={() => setHouseData(null)}
        />
      )}

      {postOpen.status && (
        <Post
          data={postOpen.data}
          groups={postOpen.groups}
          close={() => setPostOpen((prev) => ({ ...prev, status: false }))}
        />
      )}

      {callback.open && (
        <Form
          slug="main"
          callback={callback}
          setCallback={setCallback}
          close={() =>
            setCallback({
              title: "",
              description: "",
              name: "",
              open: false,
            })
          }
        />
      )}
    </>
  );
};

export default IndexPage;

export const Head = () => {
  const title = "Мое пространство";
  const description =
    "Мое пространство - ваш идеальный выбор для покупки загородного дома с отдельной территорией. У нас представлены широкий выбор домов, начиная от 5 миллионов рублей. Наша команда экспертов поможет вам найти идеальный дом, соответствующий вашим потребностям и предпочтениям. Наслаждайтесь комфортом и уединением в вашем собственном загородном доме, окруженном природой.";

  const data = {
    title: title,
    description: description,
    slug: `/`,
    preview: "/preview.jpg",
  };

  return <MetaTag data={data} />;
};
