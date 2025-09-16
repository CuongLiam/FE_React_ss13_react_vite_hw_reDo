import React, { Component } from 'react'
import Children from '../ep5/Children'

interface ParentState{
    id : number,
    name: string,
    price: string,
    quantity : number,
}

export default class Parent extends Component<object, ParentState> {
    constructor(props : object){
        super(props)

        this.state = {
            id : 1,
            name : "durian",
            price: "12.000 đ",
            quantity: 6,
        }
    }
  render() {
    const {id, name, price, quantity} = this.state
    return (
      <div>

        <Children id={id} name={name} price={price} quantity={quantity} />        
      </div>
    )
  }
}
