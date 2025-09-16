import React, { Component } from 'react'
import Children from './Children'

interface ParentStates{
    name: string,
}

export default class Parent extends Component<object, ParentStates> {
    constructor(props : object){
        super(props)

        this.state = {
            name : "Liam Josh"
        }
    }
    render() {


    return (
        <>
            <div>Parent name: {this.state.name}</div>
            <div>Children state : <Children name = {this.state.name}/></div>
        </>
    )
  }
}
