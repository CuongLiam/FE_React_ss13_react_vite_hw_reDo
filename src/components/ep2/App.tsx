import React, { Component } from 'react'

interface PropsTypes{
    greets : string,
}

interface StateTypes{
    id: number,
    username : string,
    dob : string,
    address : string,
}

export default class App extends Component<PropsTypes, StateTypes> {
    constructor(props: PropsTypes){
        super(props)

        this.state = {
            id : 1,
            username : "Liam Josh",
            dob : "20/20/2020",
            address : "NYC",
        }
    }
  render() {
    const {greets} = this.props
    return (
            <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
                <h2>Thông tin cá nhân</h2>
                <p>id: {this.state.id}</p>
                <p>name: {this.state.username}</p>
                <p>dob: {this.state.dob}</p>
                <p>address: {this.state.address}</p>
                <p>props: {greets}</p>
            </div>
    )
  }
}
