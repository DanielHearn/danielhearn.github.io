/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */

const { kebabCase } = require("lodash")

const path = require(`path`)
const { createFilePath } = require(`gatsby-source-filesystem`)
const axios = require(`axios`)
const { categories, categorySlugs } = require(`./categories`)

// Define the template for blog post
const blogPost = path.resolve(`./src/templates/blog-post.js`)
const tagTemplate = path.resolve(`./src/templates/tags.js`)
const categoryTemplate = path.resolve(`./src/templates/category.js`)

// Posts per page on category pages (a 3-column grid of two rows)
const CATEGORY_PER_PAGE = 6

/**
 * @type {import('gatsby').GatsbyNode['createPages']}
 */
exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions

  // Get all markdown blog posts sorted by date
  const result = await graphql(`
    {
      allMarkdownRemark(
        sort: { frontmatter: { date: ASC } }
        limit: 1000
        filter: { frontmatter: { hidden: { eq: false } } }
      ) {
        nodes {
          id
          fields {
            slug
          }
          frontmatter {
            relatedPosts
            category
          }
        }
      }
      tagsGroup: allMarkdownRemark(limit: 2000) {
        group(field: { frontmatter: { tags: SELECT } }) {
          fieldValue
        }
      }
    }
  `)

  if (result.errors) {
    reporter.panicOnBuild(
      `There was an error loading your blog posts`,
      result.errors
    )
    return
  }

  const posts = result.data.allMarkdownRemark.nodes

  // Create blog posts pages
  // But only if there's at least one markdown file found at "content/blog" (defined in gatsby-config.js)
  // `context` is available in the template as a prop and as a variable in GraphQL

  if (posts.length > 0) {
    posts.forEach((post, index) => {
      const previousPostId = index === 0 ? null : posts[index - 1].id
      const nextPostId = index === posts.length - 1 ? null : posts[index + 1].id

      if (!categorySlugs.includes(post.frontmatter.category)) {
        reporter.warn(
          `Post ${post.fields.slug} has category "${post.frontmatter.category}". Expected one of: ${categorySlugs.join(", ")}`
        )
      }

      createPage({
        path: post.fields.slug,
        component: blogPost,
        context: {
          id: post.id,
          slug: post.fields.slug,
          relatedPosts: post.frontmatter.relatedPosts || [],
          previousPostId,
          nextPostId,
        },
      })
    })
  }

  const tags = result.data.tagsGroup.group

  tags.forEach(tag => {
    createPage({
      path: `/tags/${kebabCase(tag.fieldValue)}/`,
      component: tagTemplate,
      context: {
        tag: tag.fieldValue,
      },
    })
  })

  // Category pages, paginated: /<slug>/, then /<slug>/page/2/, and so on.
  // Only visible posts are counted (the query above already excludes hidden ones).
  categories.forEach(category => {
    // The query above sorts oldest first, so reverse to show newest first.
    const slugs = posts
      .filter(post => post.frontmatter.category === category.slug)
      .map(post => post.fields.slug)
      .reverse()
    const numPages = Math.max(1, Math.ceil(slugs.length / CATEGORY_PER_PAGE))
    const pathFor = page =>
      page === 1 ? `/${category.slug}/` : `/${category.slug}/page/${page}/`

    for (let page = 1; page <= numPages; page++) {
      createPage({
        path: pathFor(page),
        component: categoryTemplate,
        context: {
          category: category.slug,
          slugs: slugs.slice(
            (page - 1) * CATEGORY_PER_PAGE,
            page * CATEGORY_PER_PAGE
          ),
          currentPage: page,
          numPages,
          prevPath: page > 1 ? pathFor(page - 1) : null,
          nextPath: page < numPages ? pathFor(page + 1) : null,
        },
      })
    }
  })
}

/**
 * @type {import('gatsby').GatsbyNode['onCreateNode']}
 */
exports.onCreateNode = ({ node, actions, getNode }) => {
  const { createNodeField } = actions

  if (node.internal.type === `MarkdownRemark`) {
    const value = createFilePath({ node, getNode })

    createNodeField({
      name: `slug`,
      node,
      value,
    })
  }
}

/**
 * @type {import('gatsby').GatsbyNode['createSchemaCustomization']}
 */
exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions

  // Explicitly define the siteMetadata {} object
  // This way those will always be defined even if removed from gatsby-config.js

  // Also explicitly define the Markdown frontmatter
  // This way the "MarkdownRemark" queries will return `null` even when no
  // blog posts are stored inside "content/blog" instead of returning an error
  createTypes(`
    type SiteSiteMetadata {
      author: Author
      siteUrl: String
      social: Social
    }

    type Author {
      name: String
      summary: String
    }

    type Social {
      twitter: String
    }

    type MarkdownRemark implements Node {
      frontmatter: Frontmatter
      fields: Fields
    }

    type Frontmatter {
      title: String
      description: String
      date: Date @dateformat
      updated_date: Date @dateformat
      category: String
      result: String
      relatedPosts: [String!]
      hidden: Boolean
    }

    type Fields {
      slug: String
    }
  `)
}
