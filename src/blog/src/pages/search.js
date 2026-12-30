import React from "react"
import PropTypes from "prop-types"

import { graphql } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import Search from "../components/search"
import { filterVisiblePosts } from "../utilities"

const SearchPage = ({
  data: {
    site: {
      siteMetadata: { title },
    },
    allMarkdownRemark: { nodes },
  },
  location,
}) => {
  const siteTitle = title || `Title`
  const posts = filterVisiblePosts(nodes).map(node => ({
    id: node.fields.slug,
    title: node.frontmatter.title,
    description: node.frontmatter.description,
    date: node.frontmatter.date,
    tags: node.frontmatter.tags,
    excerpt: node.excerpt,
  }))

  return (
    <Layout location={location} title={siteTitle}>
      <div className="panel">
        <h1>Search</h1>
        <Search posts={posts} />
      </div>
    </Layout>
  )
}

SearchPage.propTypes = {
  data: PropTypes.shape({
    site: PropTypes.shape({
      siteMetadata: PropTypes.shape({
        title: PropTypes.string.isRequired,
      }),
    }),
  }),
}

export default SearchPage

export const Head = () => <Seo title="Search" />

export const pageQuery = graphql`
  query {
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
          title
          description
          date(formatString: "MMMM DD, YYYY")
          tags
          hidden
        }
      }
    }
  }
`
