import React, { Component } from 'react'

interface ChildrenState{
    name : string,
}
interface ChildrenProps{
    name : string,
}

export default class Children extends Component<ChildrenProps, ChildrenState> {
    constructor(props: ChildrenProps){
        super(props)

        this.state = {
            name : props.name
        }
    }
  render() {
    return (
      <span>{this.state.name}</span>
    )
  }
}
