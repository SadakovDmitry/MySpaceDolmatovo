import React from "react";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { useStaticQuery, graphql, Link } from "gatsby";
import { IoArrowForwardSharp } from "react-icons/io5";

import * as styles from "./otherplaces.module.scss";

function Otherplaces({ slug }) {
  const data = useStaticQuery(graphql`
    query {
      allOffersJson {
        edges {
          node {
            name
            slug
            previewCard {
              childImageSharp {
                gatsbyImageData(
                  formats: [WEBP, AVIF, JPG]
                  avifOptions: { lossless: true }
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

  return (
    <div className={styles.container}>
      {data.allOffersJson.edges
        .filter((item) => item.node.slug !== slug)
        .map((item, index) => {
          const { name, slug, previewCard } = item.node;
          const imageData = getImage(
            previewCard.childImageSharp.gatsbyImageData
          );

          return (
            <Link
              to={`/${slug}`}
              className={styles.link}
              key={`offer_${index}`}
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
              <GatsbyImage
                image={imageData}
                alt={`Поселок ${name}`}
                className={styles.background}
              />
            </Link>
          );
        })}
    </div>
  );
}

export default Otherplaces;
