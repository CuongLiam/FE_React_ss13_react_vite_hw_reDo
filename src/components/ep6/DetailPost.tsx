import React, { Component } from 'react'

interface Post{
    id: number,
    title: string,
    content: string,
    author: string,
}
interface DetailPostProps{
    list: Post
}

export default class DetailPost extends Component<DetailPostProps> {
    constructor(props: DetailPostProps){
        super(props)
    }
  render() {
    const {id, title, content, author} = this.props.list
    return (
      <div style={{marginBottom: "16px"}}>
        <p>Id: {id}</p>
        <p>Title: {title}</p>
        <p>content: {content}</p>
        <p>author: {author}</p>
        <hr />
      </div>
    )
  }
}
