import React, { useState, useEffect } from "react";
import cx from "classnames";
import { useStateContext } from "../components/context";

import Postshort from "../components/blog/postshort";
import Post from "../components/blog/post";
import MetaTag from "../components/metaTag";

import * as global from "../styles/global.module.scss";
import * as styles from "../styles/layout/blog.module.scss";

function Blog() {
  const { posts, setOffset, offset } = useStateContext();

  const [open, setOpen] = useState({
    data: null,
    groups: null,
    status: false,
  });

  const paginationCount = posts ? Math.ceil(posts?.count / 30) : 0;

  useEffect(() => {
    if (open.status) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  return (
    <>
      <section className={cx(global.section, global.margintop)}>
        <div className={global.container}>
          <div className={styles.content}>
            <h2>Рассказываем о наших поселках</h2>
            <div className={global.line} />
            <div className={styles.postlist}>
              {posts &&
                posts.items.map((item) => {
                  return (
                    <Postshort
                      data={item}
                      groups={posts.groups}
                      setOpen={setOpen}
                      key={`post_${item.id}`}
                    />
                  );
                })}
            </div>
            <div className={styles.pagination}>
              {[...Array(paginationCount)].map((_, index) => {
                return (
                  <button
                    onClick={() => setOffset(index)}
                    className={cx(
                      styles.button,
                      index === offset && styles.active
                    )}
                    key={`pagination_${index}`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {open.status && (
        <Post
          data={open.data}
          groups={open.groups}
          close={() => setOpen((prev) => ({ ...prev, status: false }))}
        />
      )}
    </>
  );
}

export default Blog;

export const Head = () => {
  const title = "Блог | Мое пространство";
  const description =
    "Мое пространство - ваш идеальный выбор для покупки загородного дома с отдельной территорией. У нас представлены широкий выбор домов, начиная от 5 миллионов рублей. Наша команда экспертов поможет вам найти идеальный дом, соответствующий вашим потребностям и предпочтениям. Наслаждайтесь комфортом и уединением в вашем собственном загородном доме, окруженном природой.";

  const data = {
    title: title,
    description: description,
    slug: `/blog`,
    preview: "/preview.jpg",
  };

  return <MetaTag data={data} />;
};
