import * as React from "react"
import { Link, useStaticQuery, graphql } from "gatsby"
import Nav from "./nav"
import { tiers } from "../tiers"

const Layout = ({ location, wide = false, children }) => {
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            author {
              name
            }
            bggUrl
            siteUrl
          }
        }
      }
    `
  )

  const rootPath = `${__PATH_PREFIX__}/`
  const isRootPath = location.pathname === rootPath
  const Brand = isRootPath ? "h1" : "div"
  const { author, siteUrl, bggUrl } = site.siteMetadata

  return (
    <div className="site" data-is-root-path={isRootPath}>
      <header className="site-header">
        <div className="site-header__inner">
          <Brand className="main-heading">
            <Link to="/">
              {/* Drawn rather than a ⚄ character, to control the pip spacing */}
              <svg
                className="main-heading__mark"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect
                  x="1.5"
                  y="1.5"
                  width="21"
                  height="21"
                  rx="5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="7.75" cy="7.75" r="1.75" />
                <circle cx="16.25" cy="7.75" r="1.75" />
                <circle cx="12" cy="12" r="1.75" />
                <circle cx="7.75" cy="16.25" r="1.75" />
                <circle cx="16.25" cy="16.25" r="1.75" />
              </svg>
              Gaming with Dan
            </Link>
          </Brand>
          <Nav />
        </div>
      </header>
      <main className={`global-wrapper${wide ? " global-wrapper--wide" : ""}`}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="site-footer__inner">
          {/* The home page already explains the tiers */}
          {!isRootPath && (
            <ul className="rating-legend">
              {tiers.map(tier => (
                <li key={tier.key} className={`tier--${tier.key}`}>
                  <b>{tier.name}</b> {tier.summary}
                </li>
              ))}
            </ul>
          )}
          <div className="site-footer__links">
            <span>
              By <a href={siteUrl}>{author.name}</a>
            </span>
            <a href={bggUrl}>BoardGameGeek</a>
            <a href="mailto:games@danielhearn.co.uk">Email</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
