import React, { Component } from 'react'

interface ChildrenState{
    id : number,
    name: string,
    price: string,
    quantity : number,
}
interface ChildrenProps{
    id : number,
    name: string,
    price: string,
    quantity : number,
}

export default class Children extends Component<ChildrenProps, ChildrenState> {

    constructor(props: ChildrenProps){
        super(props)
        
        this.state = {
            id : this.props.id,
            name : this.props.name,
            price : this.props.price,
            quantity : this.props.quantity,
        }
    }
  render() {
    return (
      <div>
        <h2>Data in children component</h2>
        <p>id: {this.state.id}</p>
        <p>name: {this.state.name}</p>
        <p>price: {this.state.price}</p>
        <p>quantity: {this.state.quantity}</p>
      </div>
    )
  }
}
