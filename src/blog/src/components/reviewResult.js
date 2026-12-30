import * as React from "react"
import { Link } from "gatsby"
import { tierClass } from "../tiers"

const ReviewResult = ({ review, conclusion }) => (
  <div id="verdict" className={`ReviewResult ${tierClass(review)}`}>
    <div className="ReviewResult__header">
      <small>Verdict</small>
      {review}
    </div>
    <div className="ReviewResult__content">
      {conclusion}
      <Link to="/review_methodology/">How I rate games &rarr;</Link>
    </div>
  </div>
)

export default ReviewResult
