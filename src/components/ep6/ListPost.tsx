import React, { Component } from "react";
import DetailPost from "./DetailPost";

interface Post {
  id: number,
  title: string,
  content: string,
  author: string,
}

interface ListPostState{
  lists : Post[],
}

export default class ListPost extends Component<object, ListPostState> {
    constructor(props: object){
        super(props)
      
        this.state = {
          lists : [
            {id: 1, title: "ABC", content: "txt txt", author: "alice"},
            {id: 2, title: "DBC", content: "txt txt", author: "alice"},
            {id: 3, title: "ZBC", content: "txt txt", author: "alice"},
          ]
        }

      }
  render() {
    return(
      <>
      <div>
        <h1>Danh sach bai viet</h1>

        {this.state.lists.map((post)=>(
          <DetailPost key={post.id} list={post}/>
        ))}

        {this.state.lists.map((post) =>{
          return <DetailPost key={post.id} list={post}/>
        })}
        </div>
      </>
    );
  }
}
