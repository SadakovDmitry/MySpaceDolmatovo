import React, { useState, useEffect, useRef } from "react";
import cx from "classnames";
import { StaticImage, getImage, GatsbyImage } from "gatsby-plugin-image";
import { IoChevronForwardSharp, IoArrowForwardSharp } from "react-icons/io5";

import MetaTag from "../components/metaTag";
import Callback from "../components/callback";
import Form from "../components/form";
import Otherplaces from "../components/otherplaces";
import Story from "../components/story";
import Map from "../components/map";
import Houseback from "../images/svg/houseback";

import Area from "../images/svg/area";
import Region from "../images/svg/region";

import One from "../images/svg/flora/icons/one";
import Two from "../images/svg/flora/icons/two";
import Three from "../images/svg/flora/icons/three";
import Four from "../images/svg/flora/icons/four";
import Five from "../images/svg/flora/icons/five";
import Six from "../images/svg/flora/icons/six";

import * as global from "../styles/global.module.scss";
import * as styles from "../styles/layout/place.module.scss";

function Place(context) {
  const {
    path,
    slug,
    priority,
    heading,
    deadlines,
    name,
    promovideo,
    story,
    about,
    presentation,
    map,
    blockOne,
    blockTwo,
    blockThree,
  } = context.pageContext.data;

  const promoVideoRef = useRef(null);

  const [playVideo, setPlayVideo] = useState(false);
  const [openStory, setOpenStory] = useState(false);
  const [openMap, setOpenMap] = useState(false);
  const [callback, setCallback] = useState({
    title: "",
    description: "",
    name: "",
    open: false,
  });

  const openCallBack = () => {
    setCallback({
      id: "form_viewing",
      title: "Оставить заявку",
      description:
        "Отправим презентацию, а так же наш специалист перезвонит вам для уточнения всех деталей",
      name: "Скачать презентацию",
      presentation: presentation,
      open: true,
    });
  };

  const openCallBackProjectPriority = () => {
    setCallback({
      id: "form_viewing",
      title: "Записаться на просмотр",
      description:
        "Оставьте заявку и наш специалист перезвонит вам для уточнения всех деталей",
      name: "Записаться на просмотр",
      open: true,
    });
  };

  const locked = callback.open || openStory ? true : false;

  useEffect(() => {
    if (locked) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [locked]);

  useEffect(() => {
    if (openStory) {
      promoVideoRef.current.pause();
    } else {
      promoVideoRef.current.play();
    }
  }, [openStory]);

  return (
    <>
      <section className={global.section}>
        <div className={styles.main}>
          <div className={styles.content}>
            <button className={styles.story} onClick={() => setOpenStory(true)}>
              <div className={styles.preview}>
                <StaticImage
                  src="../images/storyicon.jpg"
                  alt={`Поселок ${name}`}
                  width={200}
                  placeholder="none"
                  className={styles.image}
                />
              </div>
            </button>
            <div className={styles.info}>
              <h2 dangerouslySetInnerHTML={{ __html: heading }} />
              {deadlines.exists && (
                <p
                  className={styles.deadlines}
                  dangerouslySetInnerHTML={{ __html: deadlines.text }}
                />
              )}
              <div className={styles.path}>
                <p className={styles.text}>{path}</p>
              </div>
            </div>
          </div>
          <div className={cx(styles.back, !playVideo && styles.transparent)}>
            <video
              autoPlay
              muted
              playsInline
              loop
              onLoadedData={() => setPlayVideo(true)}
              className={styles.video}
              ref={promoVideoRef}
            >
              <source src={promovideo} type="video/mp4" />
              Ваш браузер не поддерживает видео.
            </video>
          </div>
        </div>
      </section>
      <section className={global.section} id="about">
        <div className={global.container}>
          <div className={styles.about}>
            <div className={styles.block}>
              <h2>О поселке</h2>
              <div className={styles.info}>
                <p>{about.text}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={global.section}>
        <div className={global.container}>
          <div className={styles.first}>
            <div className={styles.info}>
              <h2 dangerouslySetInnerHTML={{ __html: blockOne.title }} />
              <h3>{blockOne.subtitle}</h3>
            </div>
            {blockOne.photo.map((item, index) => {
              const image = item.childImageSharp.gatsbyImageData;
              const imageData = getImage(image);

              return (
                <div className={styles.photo} key={`photo_${index}`}>
                  <GatsbyImage
                    image={imageData}
                    alt={`Поселок ${name}`}
                    className={styles.image}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={global.section}>
        <div className={global.container}>
          <div className={styles.presentation}>
            {priority ? (
              <h2>
                Получите комплектацию
                <br /> с более подробной информацией
                <br /> о доме
              </h2>
            ) : (
              <h2>
                Получите презентацию
                <br /> с более подробной информацией
                <br /> о поселке
              </h2>
            )}
            <div className={styles.action}>
              {priority ? (
                <button
                  className={cx(global.button, global.orange)}
                  onClick={() =>
                    setCallback({
                      id: "form_presentation",
                      title: "Получить комплектацию",
                      description:
                        "Оставьте заявку и мы отправим вам комплектацию дома",
                      name: "Получить комплектацию",
                      presentation: presentation,
                      open: true,
                    })
                  }
                >
                  <p>Получить комплектацию</p>
                </button>
              ) : (
                <button
                  className={cx(global.button, global.orange)}
                  onClick={() =>
                    setCallback({
                      id: "form_presentation",
                      title: "Получить презентацию",
                      description:
                        "Оставьте заявку и мы отправим вам презентацию",
                      name: "Получить презентацию",
                      presentation: presentation,
                      open: true,
                    })
                  }
                >
                  <p>Получить комплектацию</p>
                </button>
              )}
            </div>
            <div className={styles.background}>
              <Houseback className={styles.svg} />
            </div>
          </div>
        </div>
      </section>

      {priority && (
        <section className={global.section}>
          <div className={global.container}>
            <div className={styles.whatincluded}>
              <div className={styles.block}>
                <One className={styles.icon} />
                <p>Водоснабжение</p>
              </div>
              <div className={styles.block}>
                <Two className={styles.icon} />
                <p>Канализация</p>
              </div>
              <div className={styles.block}>
                <Three className={styles.icon} />
                <p>Отопление</p>
              </div>
              <div className={styles.block}>
                <Four className={styles.icon} />
                <p>Электроснабжение</p>
              </div>
              <div className={styles.block}>
                <Five className={styles.icon} />
                <p>Телевидение</p>
              </div>
              <div className={styles.block}>
                <Six className={styles.icon} />
                <p>Интернет</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={global.section}>
        <div className={global.container}>
          <div className={styles.second}>
            <div className={styles.block}>
              <div className={styles.info}>
                <div className={styles.leftline}>
                  <h2>{blockTwo.first.title}</h2>
                </div>

                <div className={styles.text}>
                  <p className={styles.subtitle}>{blockTwo.first.subtitle}</p>
                  <p>{blockTwo.first.text}</p>
                </div>
              </div>
            </div>
            <div className={styles.block}>
              <div className={styles.photo}>
                <GatsbyImage
                  image={getImage(
                    blockTwo.first.photo.childImageSharp.gatsbyImageData
                  )}
                  alt={`Поселок ${name}`}
                  className={styles.image}
                />
              </div>
            </div>
            <div className={styles.block}>
              <div className={styles.photo}>
                <GatsbyImage
                  image={getImage(
                    blockTwo.second.photo.childImageSharp.gatsbyImageData
                  )}
                  alt={`Поселок ${name}`}
                  className={styles.image}
                />
              </div>
            </div>
            <div className={styles.block}>
              <div className={styles.info}>
                <div className={styles.leftline}>
                  <h2>{blockTwo.second.title}</h2>
                </div>

                <div className={styles.text}>
                  <p className={styles.subtitle}>{blockTwo.second.subtitle}</p>
                  <p>{blockTwo.second.text}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {priority && (
        <section className={global.section}>
          <div className={global.container}>
            <div className={styles.finishinghouse}>
              <div className={styles.top}>
                <div className={styles.block}>
                  <StaticImage
                    src="../images/offers/flora/16.jpg"
                    alt="Кровля"
                    className={styles.background}
                  />
                  <p className={styles.text}>Кровля</p>
                </div>
                <div className={styles.block}>
                  <StaticImage
                    src="../images/offers/flora/17.jpg"
                    alt="Окна и двери"
                    className={styles.background}
                  />
                  <p className={styles.text}>Окна и двери</p>
                </div>
                <div className={styles.block}>
                  <StaticImage
                    src="../images/offers/flora/18.jpg"
                    alt="Отделка стен"
                    className={styles.background}
                  />
                  <p className={styles.text}>Отделка стен</p>
                </div>
              </div>
              <div className={styles.bottom}>
                <div className={styles.block}>
                  <StaticImage
                    src="../images/offers/flora/19.jpg"
                    alt="Потолок"
                    className={styles.background}
                  />
                  <p className={styles.text}>Потолок</p>
                </div>
                <div className={styles.block}>
                  <StaticImage
                    src="../images/offers/flora/20.jpg"
                    alt="Водопровод"
                    className={styles.background}
                  />
                  <p className={styles.text}>Водопровод</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={global.section} id="map">
        <div className={global.container}>
          <div className={styles.third}>
            <div className={styles.block}>
              <div className={styles.info}>
                <div className={styles.leftline}>
                  <h2>{blockThree.title}</h2>
                </div>
                <p dangerouslySetInnerHTML={{ __html: blockThree.text }} />
                <button className={styles.map} onClick={() => setOpenMap(true)}>
                  <p>Посмотреть на карте</p>
                  <IoChevronForwardSharp className={styles.icon} />
                </button>
              </div>
            </div>
            <div className={styles.block}>
              <div className={styles.photo}>
                <GatsbyImage
                  image={getImage(
                    blockThree.map.childImageSharp.gatsbyImageData
                  )}
                  alt={`Поселок ${name}`}
                  className={styles.image}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {priority && (
        <section className={global.section}>
          <div className={global.container}>
            <div className={styles.houses}>
              <button
                className={styles.stone}
                onClick={openCallBackProjectPriority}
              >
                <h2>Каменный дом на 7 сотках за 10,5 млн.р.</h2>
                <div className={styles.gallery}>
                  <div className={styles.image}>
                    <StaticImage
                      src="../images/offers/flora/21.jpg"
                      alt="Каменный дом в поселке Флора"
                      className={styles.background}
                    />
                  </div>
                  <div className={styles.image}>
                    <StaticImage
                      src="../images/offers/flora/22.jpg"
                      alt="Каменный дом в поселке Флора"
                      className={styles.background}
                    />
                  </div>
                </div>
                <div className={styles.button}>
                  <div className={styles.text}>
                    <p>Подробнее</p>
                  </div>
                  <div className={styles.icon}>
                    <IoArrowForwardSharp className={styles.svg} />
                  </div>
                </div>
              </button>
              <button
                className={cx(styles.block, styles.rightimage)}
                onClick={openCallBackProjectPriority}
              >
                <div className={styles.info}>
                  <div className={styles.details}>
                    <h2>Проект Традиция 150</h2>
                    <div className={styles.text}>
                      <Area className={styles.icon} />
                      <h3>
                        Площадь:{" "}
                        <span>
                          149м<sup>2</sup>
                        </span>
                      </h3>
                    </div>
                    <div className={styles.text}>
                      <Region className={styles.icon} />
                      <h3>
                        Участок: <span>7 соток</span>
                      </h3>
                    </div>
                  </div>
                  <div className={styles.cost}>
                    <h3>
                      Стоимость: <span>15млн ₽</span>
                    </h3>
                    <div className={styles.button}>
                      <div className={styles.text}>
                        <p>Подробнее</p>
                      </div>
                      <div className={styles.icon}>
                        <IoArrowForwardSharp className={styles.svg} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.image}>
                  <StaticImage
                    src="../images/offers/flora/15.jpg"
                    alt="Проект Традиция в поселке Флора"
                    className={styles.background}
                  />
                </div>
              </button>
              <button
                className={cx(styles.block, styles.leftimage)}
                onClick={openCallBackProjectPriority}
              >
                <div className={styles.image}>
                  <StaticImage
                    src="../images/offers/flora/14.jpg"
                    alt="Проект Традиция в поселке Флора"
                    className={styles.background}
                  />
                </div>
                <div className={styles.info}>
                  <div className={styles.details}>
                    <h2>Проект Традиция 200</h2>
                    <div className={styles.text}>
                      <Area className={styles.icon} />
                      <h3>
                        Площадь:{" "}
                        <span>
                          200м<sup>2</sup>
                        </span>
                      </h3>
                    </div>
                    <div className={styles.text}>
                      <Region className={styles.icon} />
                      <h3>
                        Участок: <span>12 соток</span>
                      </h3>
                    </div>
                  </div>
                  <div className={styles.cost}>
                    <h3>
                      Стоимость: <span>18млн ₽</span>
                    </h3>
                    <div className={styles.button}>
                      <div className={styles.text}>
                        <p>Подробнее</p>
                      </div>
                      <div className={styles.icon}>
                        <IoArrowForwardSharp className={styles.svg} />
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </section>
      )}

      {priority && (
        <section className={global.section}>
          <div className={global.container}>
            <h2>Уникальные ипотечные программы</h2>
            <div className={global.line} />
            <div className={styles.mortgage}>
              <div className={styles.top}>
                <div className={styles.left}>
                  <div className={cx(styles.block, styles.gray)}>
                    <div className={styles.combined}>
                      <h3 className={styles.head}>8 банков-партнеров</h3>
                      <div className={styles.description}>
                        <p className={styles.subtitle}>214-Ф3. Эскроу-счет</p>
                      </div>
                    </div>
                  </div>
                  <div className={cx(styles.block, styles.gray)}>
                    <h3 className={styles.head}>От 6,5% на 2 года</h3>
                    <div className={styles.description}>
                      <h3 className={styles.title}>20% первый взнос</h3>
                      <p className={styles.subtitle}>
                        Гарантируем реализацию вашего дома через 2 года. Ставка
                        по ипотеке
                      </p>
                    </div>
                  </div>
                </div>
                <div className={styles.right}>
                  <div className={cx(styles.block, styles.special)}>
                    <h2 className={styles.head}>
                      Продлеваем
                      <br />
                      льготную ипотеку
                    </h2>
                    <p>
                      Компенсируем процентную ставку по всей сумме кредита до 8%
                      на год
                    </p>
                    <StaticImage
                      src="../images/offers/flora/13.jpg"
                      alt="Поселок Флора"
                      className={styles.background}
                    />
                  </div>
                </div>
              </div>
              <div className={styles.bottom}>
                <div className={styles.left}>
                  <div className={cx(styles.block, styles.gray)}>
                    <h3 className={styles.head}>6% для IT-специалистов</h3>
                    <div className={styles.description}>
                      <h3 className={styles.title}>От 54 000₽ / мес</h3>
                      <p className={styles.subtitle}>
                        Первый взнос от 20,1%, кредит до 9 млн
                      </p>
                    </div>
                  </div>
                </div>

                <div className={styles.right}>
                  <div className={cx(styles.block, styles.gray)}>
                    <h3 className={styles.head}>От 6% для семей с детьми</h3>
                    <div className={styles.description}>
                      <h3 className={styles.title}>От 54 300 ₽ / мес</h3>
                      <p className={styles.subtitle}>
                        Если ребенок рожден после 1 января 2018 года или в семье
                        два и более несовершеннолетних ребенка
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={global.section}>
        <div className={global.container}>
          <Callback setCallback={openCallBack} />
        </div>
      </section>
      <section className={global.section}>
        <div className={global.container}>
          <h2>Смотреть другие поселки</h2>
          <div className={global.line} />
          <Otherplaces slug={slug} />
        </div>
      </section>
      {callback.open && (
        <Form
          slug={slug}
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

      <Story
        open={openStory}
        label={story.info}
        videos={story}
        close={() => setOpenStory(false)}
      />

      {openMap && <Map close={() => setOpenMap(false)} url={map} />}
    </>
  );
}

export default Place;

export const Head = (context) => {
  const { slug, about } = context.pageContext.data;

  const data = {
    title: `${about.title} | Мое пространство`,
    description: about.text,
    slug: `/${slug}`,
    preview: `/preview${slug}.jpg`,
  };

  return <MetaTag data={data} />;
};
