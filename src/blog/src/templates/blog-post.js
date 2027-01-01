import * as React from "react"
import { Link, graphql, withPrefix } from "gatsby"

import Bio from "../components/bio"
import Layout from "../components/layout"
import Seo from "../components/seo"
import RecommendationTable from "../components/recommendationTable"
import ReviewResult from "../components/reviewResult"
import Tags from "../components/tags"
import CoverPlaceholder from "../components/coverPlaceholder"
import { tierClass } from "../tiers"
import { getCategory } from "../../categories"
import Lightbox from "yet-another-react-lightbox"
import Captions from "yet-another-react-lightbox/plugins/captions"
import "yet-another-react-lightbox/styles.css"
import "yet-another-react-lightbox/plugins/captions.css"

const BlogPostTemplate = ({
  data: { site, markdownRemark: post, relatedPosts, fields },
  location,
}) => {
  const siteTitle = site.siteMetadata?.title || `Title`
  const tags = post.frontmatter.tags
  const title = post.frontmatter.title
  const date = post.frontmatter.date
  const updated_date = post.frontmatter.updated_date
  const category = getCategory(post.frontmatter.category)

  const [open, setOpen] = React.useState(false)
  const [images, setImages] = React.useState([])
  const [imageIndex, setImageIndex] = React.useState(null)
  const captionsRef = React.useRef(null)

  React.useEffect(() => {
    const imageElements = [
      ...document.querySelectorAll('section[itemprop="articleBody"] img'),
    ]

    setImages(
      imageElements.map(img => {
        return {
          src: img.srcset.split(",").pop().split(" ")[0].trim() || img.src,
          description: img.alt,
          imageFit: "contain",
        }
      })
    )

    imageElements.forEach((image, i) => {
      image.addEventListener("click", e => {
        e.preventDefault()
        setImageIndex(i)
      })
    })
  }, [])

  React.useEffect(() => {
    if (imageIndex !== null && imageIndex >= 0) {
      setOpen(true)
    } else {
      setOpen(false)
    }
  }, [imageIndex])

  return (
    <Layout location={location} title={siteTitle}>
      <article
        className={`blog-post panel category--${post.frontmatter.category}`}
        itemScope
        itemType="http://schema.org/Article"
      >
        <header>
          {category && (
            <p className="post-category">
              <Link to={`/${category.slug}/`}>{category.name}</Link>
            </p>
          )}
          <h1 itemProp="headline">{title}</h1>
          <p className="post-meta">
            <span>{date}</span>
            {updated_date && <span>Updated {updated_date}</span>}
          </p>
          {post.frontmatter.review && (
            <a
              href="#verdict"
              className={`badge ${tierClass(post.frontmatter.review)}`}
            >
              {post.frontmatter.review}
            </a>
          )}
          {tags?.length && <Tags tags={tags} />}
        </header>
        <section
          dangerouslySetInnerHTML={{ __html: post.html }}
          itemProp="articleBody"
        />
        {post.frontmatter.pros?.length && (
          <RecommendationTable
            pros={post.frontmatter.pros}
            cons={post.frontmatter.cons}
          />
        )}
        {post.frontmatter.review && (
          <ReviewResult
            review={post.frontmatter.review}
            conclusion={post.frontmatter.conclusion}
          />
        )}
        {post.frontmatter.buy_links && (
          <>
            <h4>Available to Buy At</h4>
            <div className="buy-links">
              {Object.keys(post.frontmatter.buy_links).map(key => {
                const parts = post.frontmatter.buy_links[key].split(": ")
                return (
                  <a key={key} href={parts[1]}>
                    {parts[0]} &#8599;
                  </a>
                )
              })}
            </div>
          </>
        )}
        <hr />
        <footer>
          <Bio />
        </footer>

        {images.length > 0 && (
          <Lightbox
            open={open}
            close={() => setOpen(false)}
            slides={images}
            plugins={[Captions]}
            captions={{ ref: captionsRef, descriptionTextAlign: "center" }}
            on={{
              click: () => {
                ;(captionsRef.current?.visible
                  ? captionsRef.current?.hide
                  : captionsRef.current?.show)?.()
              },
            }}
            index={imageIndex}
          />
        )}
      </article>
      {relatedPosts?.edges?.length > 0 && (
        <section className="panel">
          <h3>Related Content</h3>
          <ol className="related-content" style={{ listStyle: `none` }}>
            {relatedPosts.edges
              .slice(0, 3)
              .map(post => post.node)
              .map(post => {
                const title = post.frontmatter.title || post.fields.slug
                return (
                  <li key={post.fields.slug} className="list-item">
                    <Link to={post.fields.slug} itemProp="url">
                      <article
                        className="post-list-item"
                        itemScope
                        itemType="http://schema.org/Article"
                      >
                        <div className="related-content__header">
                          {post.frontmatter.thumbnail ? (
                            <img
                              src={withPrefix(
                                post.frontmatter.thumbnail.childImageSharp
                                  .resize.src
                              )}
                              alt={`Cover of ${title}`}
                            />
                          ) : (
                            <CoverPlaceholder />
                          )}
                        </div>
                        <div className="related-content__title">
                          <header>
                            <h4>
                              <span itemProp="headline">{title}</span>
                            </h4>
                            <small>{post.frontmatter.date}</small>
                          </header>
                        </div>
                      </article>
                    </Link>
                  </li>
                )
              })}
          </ol>
        </section>
      )}
    </Layout>
  )
}

export const Head = ({ data: { markdownRemark: post }, location }) => {
  return (
    <Seo
      title={post.frontmatter.title}
      description={post.frontmatter.description || post.excerpt}
      pathname={location.pathname}
      image={post.frontmatter.thumbnail?.childImageSharp?.og?.src}
    />
  )
}

export default BlogPostTemplate

export const pageQuery = graphql`
  query BlogPostBySlug($id: String!, $relatedPosts: [String!]!) {
    site {
      siteMetadata {
        title
      }
    }
    markdownRemark(id: { eq: $id }) {
      id
      excerpt(pruneLength: 160)
      html
      frontmatter {
        title
        date(formatString: "MMMM DD, YYYY")
        updated_date(formatString: "MMMM DD, YYYY")
        description
        category
        tags
        pros
        cons
        review
        buy_links
        conclusion
        thumbnail {
          childImageSharp {
            og: resize(width: 1200, height: 630) {
              src
            }
          }
        }
      }

      fields {
        slug
      }
    }
    relatedPosts: allMarkdownRemark(
      filter: { fields: { slug: { in: $relatedPosts } } }
    ) {
      edges {
        node {
          id
          frontmatter {
            title
            date(formatString: "MMMM DD, YYYY")
            thumbnail {
              childImageSharp {
                resize(width: 400, height: 400) {
                  src
                }
              }
            }
          }
          fields {
            slug
          }
        }
      }
    }
  }
`
