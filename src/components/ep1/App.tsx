import React, { Component } from 'react'

interface StateTypes{
    username : string,
}

export default class App extends Component<object, StateTypes> {
    constructor(props: object){
        super(props)
        this.state = {
            username: "Liam Josh",
        }
    }
  render() {
    const handleChangeName = ()=>{
        if(this.state.username == "Liam Josh"){
            this.setState({
                username : "Alice Cradle"
            })
        } else{
            this.setState({
                username : "Liam Josh"
            })
        }
    }
    return (
      <div>
        <h1>{this.state.username}</h1>
        <button onClick={handleChangeName}>click me</button>
      </div>
    )
  }
}
