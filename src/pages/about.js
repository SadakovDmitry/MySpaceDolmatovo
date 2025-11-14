import React from "react";
import cx from "classnames";
import { StaticImage } from "gatsby-plugin-image";

import MemoHouseabout from "../images/svg/houseabout";
import LogoBankRF from "../images/partners/domrf.svg";
import MetaTag from "../components/metaTag";

import * as global from "../styles/global.module.scss";
import * as styles from "../styles/layout/about.module.scss";

function About() {
  return (
    <>
      <section className={cx(global.section, global.margintop)}>
        <div className={global.container}>
          <div className={styles.mainscreen}>
            <div className={styles.title}>
              <h2>О нас</h2>
            </div>
            <div className={styles.text}>
              <p className={styles.accent_text}>Мое пространство</p>
              <p>
                Лучшие цены на дома комфорт класса. За 16 лет работы на рынке
                загородной недвижимости мы разработали и внедрили собственную
                систему застройки, позволяющую создавать комфортные поселки в
                среде с развитой инфраструктурой и обслуживанием. Каждый дом —
                эталон функциональности и удобства для жителей.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className={global.section}>
        <div className={global.container}>
          <div className={styles.information}>
            <div className={styles.second}>
              <div className={styles.block}>
                <div className={styles.info}>
                  <div className={styles.text}>
                    <p className={styles.subtitle}>
                      МОЕ ПРОСТРАНСТВО входит в группу компаний GREENMOS,
                    </p>
                    <p>
                      которая еще в 2009 году начала реализацию проекта
                      строительства коттеджного поселка Долматово, находящегося
                      в экологически чистом месте в 87 км от Москвы по
                      Ярославскому шоссе.
                    </p>
                  </div>
                </div>
              </div>
              <div className={styles.block}>
                <div className={styles.photo}>
                  <StaticImage
                    src="../images/1-4.jpg"
                    alt="Загородные дома Мое пространство"
                    className={styles.image}
                  />
                </div>
              </div>
              <div className={styles.block}>
                <div className={styles.photo}>
                  <StaticImage
                    src="../images/1-3.jpg"
                    alt="Загородные дома Мое пространство"
                    className={styles.image}
                  />
                </div>
              </div>
              <div className={styles.block}>
                <div className={styles.info}>
                  <div className={styles.text}>
                    <p className={styles.subtitle}>БЕЗОПАСНОСТЬ И КОМФОРТ</p>
                    <p>
                      В настоящее время в поселке действуют охрана, проводится
                      фермерская выездная торговля, есть футбольное поле,
                      детская площадка, построена часовня, работает служба
                      сервиса. Администрация поселка постоянно работает над
                      улучшением качества обслуживания жителей.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.more}>
              <MemoHouseabout className={styles.illustration} />
              <p>
                Сегодня Долматово — один из наиболее известных проектов,
                представленных под брендом МОЕ ПРОСТРАНСТВО. Но мы не стоим на
                месте и предлагаем новые комфортные решения для загородной жизни
                в непосредственной близости от столицы.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className={global.section}>
        <div className={global.container}>
          <div className={styles.partners}>
            <div className={styles.head}>
              <div className={styles.block}>
                <p className={styles.accent_text}>
                  Приглашаем посетить наши объекты и убедиться самим в стандарте
                  качества нашего строительства.
                </p>
              </div>
              <div className={styles.block}>
                <p>
                  В 2024 году мы активно застраиваем локацию ФЛОРА в 20 км от
                  МКАД, в пешей доступности от города Ивантеевка.
                </p>
              </div>
            </div>
            <div className={styles.links}>
              <div className={styles.block}>
                <p>аккредитованы:</p>
                <a
                  href="https://дом.рф"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  <img
                    src={LogoBankRF}
                    alt="Логотип Дом РФ"
                    className={styles.logo}
                  />
                </a>
              </div>
              <div className={styles.block}>
                <p>партнеры:</p>
                <a
                  href="http://www.sberbank.ru/ru/person"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  <StaticImage
                    src="../images/partners/sber.png"
                    placeholder="none"
                    objectFit="contain"
                    alt="Логотип Сбербанк"
                    className={styles.logo}
                  />
                </a>
              </div>
              <div className={styles.block}>
                <p>группа компаний:</p>
                <a
                  href="https://greenmos.ru"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  <StaticImage
                    src="../images/partners/greenmos.png"
                    placeholder="none"
                    objectFit="contain"
                    alt="Логотип Гринмос"
                    className={styles.logo}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;

export const Head = () => {
  const title = "О нас | Мое пространство";
  const description =
    "Мое пространство - ваш идеальный выбор для покупки загородного дома с отдельной территорией. У нас представлены широкий выбор домов, начиная от 5 миллионов рублей. Наша команда экспертов поможет вам найти идеальный дом, соответствующий вашим потребностям и предпочтениям. Наслаждайтесь комфортом и уединением в вашем собственном загородном доме, окруженном природой.";

  const data = {
    title: title,
    description: description,
    slug: `/about`,
    preview: "/preview.jpg",
  };

  return <MetaTag data={data} />;
};
