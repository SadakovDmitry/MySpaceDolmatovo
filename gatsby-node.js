const path = require("path");
const FilterWarningsPlugin = require("webpack-filter-warnings-plugin");

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions;

  const offersData = await graphql(`
    query {
      allOffersJson {
        edges {
          node {
            name
            heading
            deadlines {
              exists
              text
            }
            path
            slug
            priority
            map
            promovideo
            story {
              desktop
              mobile
              info {
                title
                text
              }
            }
            presentation
            about {
              title
              text
            }
            blockOne {
              title
              subtitle
              photo {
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
            blockTwo {
              first {
                title
                subtitle
                text
                photo {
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
              second {
                title
                subtitle
                text
                photo {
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
            blockThree {
              title
              text
              map {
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
    }
  `);

  // Страницы направлений
  offersData.data.allOffersJson.edges.forEach((data) => {
    createPage({
      path: `/${data.node.slug}`,
      component: path.resolve("./src/templates/place.js"),
      context: {
        data: data.node,
      },
    });
  });
};

exports.onCreateWebpackConfig = ({ actions }) => {
  actions.setWebpackConfig({
    plugins: [
      new FilterWarningsPlugin({
        exclude:
          /mini-css-extract-plugin[^]*Conflicting order. Following module has been added:/,
      }),
    ],
  });
};
