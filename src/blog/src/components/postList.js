import * as React from "react"
import { Link, withPrefix } from "gatsby"
import { tierClass } from "../tiers"
import CoverPlaceholder from "./coverPlaceholder"

/**
 * A list of posts. Each post needs `fields.slug` and `frontmatter`
 * (title, date, updated_date, description, thumbnail) as queried in the pages.
 *
 * Posts are shown as a grid of cards: cover, verdict, title and summary.
 */
const PostList = ({ posts }) => (
  <ol className="post-cards">
    {posts.map(post => {
      const title = post.frontmatter.title || post.fields.slug
      return (
        <li key={post.fields.slug} className="list-item">
          <article
            className="post-list-item"
            itemScope
            itemType="http://schema.org/Article"
          >
            <div className="post-cover">
              {post.frontmatter.thumbnail ? (
                <img
                  src={withPrefix(
                    post.frontmatter.thumbnail.childImageSharp.resize.src
                  )}
                  alt={`Cover of ${title}`}
                  loading="lazy"
                />
              ) : (
                <CoverPlaceholder />
              )}
              {post.frontmatter.review && (
                <span className={`badge ${tierClass(post.frontmatter.review)}`}>
                  {post.frontmatter.review}
                </span>
              )}
            </div>
            <div className="post-body">
              <header>
                <h2>
                  <Link to={post.fields.slug} itemProp="url">
                    <span itemProp="headline">{title}</span>
                  </Link>
                </h2>
                <small>{post.frontmatter.date}</small>
              </header>
              <section>
                <p
                  dangerouslySetInnerHTML={{
                    __html: post.frontmatter.description || post.excerpt,
                  }}
                  itemProp="description"
                />
              </section>
            </div>
          </article>
        </li>
      )
    })}
  </ol>
)

export default PostList
