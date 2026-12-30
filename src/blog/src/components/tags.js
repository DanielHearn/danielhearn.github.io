import * as React from "react"
import { Link } from "gatsby"
import kebabCase from "lodash/kebabCase"

const hiddenTags = ["Board Games"]

const Tags = ({ tags }) => {
  return (
    <div className="tag-list">
      {tags
        ?.filter(tag => !hiddenTags.includes(tag))
        .map(tag => (
          <Link key={tag} className="tag" to={`/tags/${kebabCase(tag)}/`}>
            {tag}
          </Link>
        ))}
    </div>
  )
}

export default Tags
