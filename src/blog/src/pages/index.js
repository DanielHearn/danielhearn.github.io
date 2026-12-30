import * as React from "react"
import { Link, graphql } from "gatsby"
import { filterVisiblePosts } from "../utilities"

import Layout from "../components/layout"
import Seo from "../components/seo"
import PostList from "../components/postList"
import { categories } from "../../categories"
import { tiers } from "../tiers"

const LATEST_PER_CATEGORY = 3

const BlogIndex = ({ data, location }) => {
  const siteTitle = data.site.siteMetadata?.title || `Title`
  const posts = filterVisiblePosts(data.allMarkdownRemark.nodes)

  const sections = categories.map(category => ({
    category,
    categoryPosts: posts.filter(
      post => post.frontmatter?.category === category.slug
    ),
  }))
  const filled = sections.filter(section => section.categoryPosts.length > 0)
  const empty = sections.filter(section => section.categoryPosts.length === 0)

  return (
    <Layout location={location} title={siteTitle} wide>
      <section className="hero">
        <h2>Board games, video games and tech</h2>
        <p>Reviews and opinion from a software engineer who likes to play.</p>
        <div className="hero__actions">
          <Link to="/board-games/">Browse reviews</Link>
          <Link to="/tags/highly-recommend/">Top picks</Link>
        </div>
      </section>

      {filled.map(({ category, categoryPosts }) => (
        <section
          key={category.slug}
          className={`panel category--${category.slug}`}
        >
          <div className="panel__header">
            <h2>{category.name}</h2>
            <Link to={`/${category.slug}/`}>View all &rarr;</Link>
          </div>
          <PostList posts={categoryPosts.slice(0, LATEST_PER_CATEGORY)} />
        </section>
      ))}

      {empty.length > 0 && (
        <div className="coming-soon">
          {empty.map(({ category }) => (
            <Link
              key={category.slug}
              to={`/${category.slug}/`}
              className={`category--${category.slug}`}
            >
              <b>{category.name}</b>
              <span>Coming soon</span>
            </Link>
          ))}
        </div>
      )}

      <section className="panel">
        <div className="panel__header">
          <h2>How I rate</h2>
          <Link to="/review_methodology/">Full methodology &rarr;</Link>
        </div>
        <ul className="tier-grid">
          {tiers.map(tier => (
            <li key={tier.key} className={`tier--${tier.key}`}>
              <b>{tier.name}</b>
              <span>{tier.summary}</span>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  )
}

export default BlogIndex

/**
 * Head export to define metadata for the page
 *
 * See: https://www.gatsbyjs.com/docs/reference/built-in-components/gatsby-head/
 */
export const Head = ({ location }) => (
  <Seo title="Home" pathname={location.pathname} />
)

export const pageQuery = graphql`
  {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
      nodes {
        excerpt
        fields {
          slug
        }
        frontmatter {
          date(formatString: "MMMM DD, YYYY")
          updated_date(formatString: "MMMM DD, YYYY")
          title
          description
          category
          review
          thumbnail {
            childImageSharp {
              resize(width: 600) {
                src
              }
            }
          }
          hidden
        }
      }
    }
  }
`
