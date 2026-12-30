import * as React from "react"
import PropTypes from "prop-types"
import { Link, graphql, withPrefix } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"
import PostList from "../components/postList"
import { filterVisiblePosts } from "../utilities"
import { getCategory } from "../../categories"

/**
 * Lists one page of posts for a category (board games, video games, tech...).
 * gatsby-node passes the slugs for this page, so topics don't mix.
 */
const CategoryTemplate = ({ pageContext, data, location }) => {
  const category = getCategory(pageContext.category)
  const posts = filterVisiblePosts(data.allMarkdownRemark.nodes)
  const { currentPage, numPages, prevPath, nextPath } = pageContext

  return (
    <Layout location={location} title={category.name} wide>
      <header className={`category-header category--${category.slug}`}>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
        <div className="category-links">
          {category.links.map(link => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </div>
      </header>
      {posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <p>No posts here yet.</p>
      )}
      {numPages > 1 && (
        <nav className="pagination" aria-label="Pages">
          {prevPath ? (
            <Link to={prevPath} rel="prev">
              &larr; Newer posts
            </Link>
          ) : (
            <span />
          )}
          <span className="pagination__status">
            Page {currentPage} of {numPages}
          </span>
          {nextPath ? (
            <Link to={nextPath} rel="next">
              Older posts &rarr;
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
      <div className="category-footer">
        <Link to="/">Back home</Link>
        <a href={withPrefix(`/${category.slug}/rss.xml`)}>RSS feed</a>
      </div>
    </Layout>
  )
}

export const Head = ({ pageContext, data, location }) => {
  const category = getCategory(pageContext.category)
  const visibleCount = filterVisiblePosts(data.allMarkdownRemark.nodes).length

  return (
    <Seo
      title={category.title}
      description={category.description}
      pathname={location.pathname}
      // Don't index an empty category page: it has nothing useful to rank.
      noindex={visibleCount === 0}
    />
  )
}

CategoryTemplate.propTypes = {
  pageContext: PropTypes.shape({
    category: PropTypes.string.isRequired,
  }),
  data: PropTypes.shape({
    allMarkdownRemark: PropTypes.shape({
      nodes: PropTypes.array.isRequired,
    }),
  }),
}

export default CategoryTemplate

export const pageQuery = graphql`
  query CategoryPosts($slugs: [String!]!) {
    allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      filter: { fields: { slug: { in: $slugs } } }
    ) {
      nodes {
        excerpt
        fields {
          slug
        }
        frontmatter {
          title
          date(formatString: "MMMM DD, YYYY")
          updated_date(formatString: "MMMM DD, YYYY")
          description
          hidden
          review
          thumbnail {
            childImageSharp {
              resize(width: 600) {
                src
              }
            }
          }
        }
      }
    }
  }
`
