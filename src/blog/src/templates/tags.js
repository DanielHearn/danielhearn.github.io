import React from "react"
import PropTypes from "prop-types"

import Layout from "../components/layout"
import Seo from "../components/seo"
import { Link, graphql } from "gatsby"
import PostList from "../components/postList"
import { filterVisiblePosts } from "../utilities"

const Tags = ({ pageContext, data, location }) => {
  const { tag } = pageContext
  const { edges } = data.allMarkdownRemark

  return (
    <Layout location={location} title={tag} wide>
      <header className="category-header">
        <h1>{tag === "Review" ? "Reviews" : tag}</h1>
      </header>
      <PostList posts={filterVisiblePosts(edges.map(edge => edge.node))} />
      <Link to="/">Back home</Link>
    </Layout>
  )
}

export const Head = ({ pageContext, location }) => {
  return (
    <Seo
      title={pageContext.tag}
      description={`All posts for the tag ${pageContext.tag}`}
      pathname={location.pathname}
      // Tag pages mix topics and overlap with the category pages, so keep
      // them out of search results and let the category pages rank.
      noindex
    />
  )
}

Tags.propTypes = {
  pageContext: PropTypes.shape({
    tag: PropTypes.string.isRequired,
  }),
  data: PropTypes.shape({
    allMarkdownRemark: PropTypes.shape({
      totalCount: PropTypes.number.isRequired,
      edges: PropTypes.arrayOf(
        PropTypes.shape({
          node: PropTypes.shape({
            frontmatter: PropTypes.shape({
              title: PropTypes.string.isRequired,
            }),
            fields: PropTypes.shape({
              slug: PropTypes.string.isRequired,
            }),
          }),
        }).isRequired
      ),
    }),
  }),
}

export default Tags

export const pageQuery = graphql`
  query ($tag: String) {
    allMarkdownRemark(
      limit: 2000
      sort: { frontmatter: { date: DESC } }
      filter: { frontmatter: { tags: { in: [$tag] } } }
    ) {
      totalCount
      edges {
        node {
          excerpt
          fields {
            slug
          }
          frontmatter {
            date(formatString: "MMMM DD, YYYY")
            updated_date(formatString: "MMMM DD, YYYY")
            title
            description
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
  }
`
