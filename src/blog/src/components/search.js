import React, { Component } from "react"
import * as JsSearch from "js-search"
import { Link } from "gatsby"

class Search extends Component {
  state = {
    search: null,
    searchResults: [],
    searchQuery: "",
  }
  componentDidMount() {
    this.rebuildIndex(this.props.posts)
  }

  /**
   * rebuilds the overall index based on the options
   */
  rebuildIndex = documents => {
    const search = new JsSearch.Search("id")
    /**
     * defines an indexing strategy for the data
     * more about it in here https://github.com/bvaughn/js-search#configuring-the-index-strategy
     */
    search.indexStrategy = new JsSearch.PrefixIndexStrategy()
    /**
     * defines the sanitizer for the search
     * to prevent some of the words from being excluded
     *
     */
    search.sanitizer = new JsSearch.LowerCaseSanitizer()
    /**
     * defines the search index
     * read more in here https://github.com/bvaughn/js-search#configuring-the-search-index
     */
    search.searchIndex = new JsSearch.TfIdfSearchIndex("title")
    search.addIndex("title")
    search.addIndex("tags")
    search.addDocuments(documents)
    this.setState({ search })
  }

  /**
   * handles the input change and perform a search with js-search
   * in which the results will be added to the state
   */
  searchData = e => {
    const { search } = this.state
    const searchQuery = e.target.value
    // Always keep what was typed, even if the index isn't ready yet
    this.setState({
      searchQuery,
      searchResults: search ? search.search(searchQuery) : [],
    })
  }
  handleSubmit = e => {
    e.preventDefault()
  }

  render() {
    const { searchResults, searchQuery } = this.state
    return (
      <div>
        <div style={{ margin: "0 auto" }}>
          <form onSubmit={this.handleSubmit}>
            <div style={{ margin: "0 auto" }}>
              <input
                id="Search"
                className="search"
                value={searchQuery}
                onChange={this.searchData}
                placeholder="Search"
              />
            </div>
          </form>
          {searchQuery && (
            <div>
              {searchResults?.length ? (
                <ol className="search-results" style={{ listStyle: `none` }}>
                  {searchResults.map(post => {
                    const title = post.title || post.slug
                    return (
                      <li key={post.slug} className="list-item">
                        <article
                          className="post-list-item"
                          itemScope
                          itemType="http://schema.org/Article"
                        >
                          <div>
                            <header>
                              <h2>
                                <Link to={post.id} itemProp="url">
                                  <span itemProp="headline">{title}</span>
                                </Link>
                              </h2>
                              <small>{post.date}</small>
                            </header>
                            <section>
                              <p
                                dangerouslySetInnerHTML={{
                                  __html: post.description || post.excerpt,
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
              ) : (
                <div style={{ marginTop: "2em" }}>
                  <span>No matching results</span>
                </div>
              )}
            </div>
          )}
        </div>
        <div style={{ marginTop: "2em" }}>
          <Link to="/">Back home</Link>
        </div>
      </div>
    )
  }
}
export default Search
