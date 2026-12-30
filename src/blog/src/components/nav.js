/**
 * Site navigation: home, one link per category, then a search icon.
 */

import * as React from "react"
import { Link } from "gatsby"
import { categories } from "../../categories"

const Nav = () => (
  <nav className="nav">
    <Link to="/" activeClassName="nav--active">
      Home
    </Link>
    {categories.map(category => (
      <Link
        key={category.slug}
        to={`/${category.slug}/`}
        className={`category--${category.slug}`}
        activeClassName="nav--active"
        partiallyActive
      >
        {category.name}
      </Link>
    ))}
    <Link
      to="/search/"
      className="nav__search"
      activeClassName="nav--active"
      aria-label="Search"
      title="Search"
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </svg>
    </Link>
  </nav>
)

export default Nav
